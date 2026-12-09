'use client';
import { useDeferredValue, useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { usePricing } from '../pricing-provider';
import { validAnniversary } from '@/lib/anniversary';
import { compressPhoto } from '@/lib/compress-photo';
import type { CapsulePageProps, FlowStep } from './model';
import {
  ThemeMode,
  CardKey,
  OrderStatus,
  AdminOrderFilter,
  CardDetail,
  CapsuleOrder,
  CARD_KEYS,
  cloneDefaultCards,
} from './model';

export function useCapsuleController({
  page = 'form',
  capsule,
  initialTheme = 'pasangan',
  demo = false,
}: CapsulePageProps) {
  const router = useRouter();
  const { pricing, refresh: refreshPricing } = usePricing();

  // Navigation & Database State
  const step = page;
  const setStep = (next: FlowStep) => {
    router.push(
      next === 'admin' ? '/admin' : next === 'form' ? '/orders' : `/${activeCapsuleSlug}`,
    );
  };
  const [ordersDB, setOrdersDB] = useState<CapsuleOrder[]>(capsule ? [capsule] : []);
  const [busy, setBusy] = useState(false);
  const [revenueSummary, setRevenueSummary] = useState<Record<string, number> | null>(null);
  const [receiptFile, setReceiptFile] = useState<File | null>(null);
  const [songFile, setSongFile] = useState<File | null>(null);
  const [polaroidFiles, setPolaroidFiles] = useState<(File | null)[]>([null, null, null]);
  const [processingPhotos, setProcessingPhotos] = useState([false, false, false]);
  const photoGeneration = useRef(0);
  const [localSong, setLocalSong] = useState('');
  const [progressLoaded, setProgressLoaded] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const [pinError, setPinError] = useState(false);
  const request = async (method: string, body?: unknown) => {
    const response = await fetch('/api/orders', {
      method,
      headers: {
        ...(body instanceof FormData ? {} : { 'Content-Type': 'application/json' }),
      },
      body: body instanceof FormData ? body : body ? JSON.stringify(body) : undefined,
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || 'Operasi gagal.');
    if (data.summary) setRevenueSummary(data.summary);
    return data;
  };
  const [toasts, setToasts] = useState<{ id: number; text: string }[]>([]);
  const [hearts, setHearts] = useState<{ id: number; x: number; y: number; emoji: string }[]>([]);

  // Step 1: Customer Order Form State
  const [formTheme, setFormTheme] = useState<ThemeMode>(initialTheme);
  const [confirmation, setConfirmation] = useState<{
    code: string;
    slug: string;
    pin: string;
  } | null>(null);
  const [confirmationCopied, setConfirmationCopied] = useState(false);
  const [formSlug, setFormSlug] = useState('');
  const [formRecipient, setFormRecipient] = useState('');
  const [formSender, setFormSender] = useState('');
  const [formPin, setFormPin] = useState('');
  const [formWa, setFormWa] = useState('');
  const [formSong, setFormSong] = useState('Nadhif Basalamah — Bergema Sampai Selamanya');
  const [formPayer, setFormPayer] = useState('');
  const [activeCardTab, setActiveCardTab] = useState<CardKey>('kangen');
  const [draftCards, setDraftCards] = useState<Record<CardKey, CardDetail>>(() =>
    cloneDefaultCards(),
  );
  const resetDraftCards = () => {
    photoGeneration.current++;
    setProcessingPhotos([false, false, false]);
    setDraftCards(cloneDefaultCards(formTheme));
    setPolaroidFiles([null, null, null]);
  };
  useEffect(() => {
    photoGeneration.current++;
    setProcessingPhotos([false, false, false]);
    setDraftCards(cloneDefaultCards(formTheme));
    setPolaroidFiles([null, null, null]);
  }, [formTheme]);
  const [draftReceipt, setDraftReceipt] = useState<{
    url: string;
    name: string;
  }>({ url: '', name: '' });

  // Step 2: Private Owner Dashboard State
  const [isAdminAuth, setIsAdminAuth] = useState(false);
  const [adminEmail, setAdminEmail] = useState('');
  const [adminPass, setAdminPass] = useState('');
  const [selectedOrderId, setSelectedOrderId] = useState('ORD-003');
  const [adminSearch, setAdminSearch] = useState('');
  const [adminFilter, setAdminFilter] = useState<AdminOrderFilter>('all');
  const [adminPage, setAdminPage] = useState(1);
  const [zoomedReceiptOrderId, setZoomedReceiptOrderId] = useState<string | null>(null);
  const ADMIN_PAGE_SIZE = 7;

  // Step 3: Live Capsule (/[slug]) State
  const activeCapsuleSlug = capsule?.slug || '';
  const [capsulePinInput, setCapsulePinInput] = useState('');
  const [capsuleUnlocked, setCapsuleUnlocked] = useState(false);
  const [capsuleOpenedIds, setCapsuleOpenedIds] = useState<CardKey[]>([]);
  const [capsuleEnergy, setCapsuleEnergy] = useState(40);
  const [capsuleCustomFood, setCapsuleCustomFood] = useState('');
  const [capsuleWorryText, setCapsuleWorryText] = useState('');
  const [capsuleQuoteIdx, setCapsuleQuoteIdx] = useState(0);
  const [heroWiggle, setHeroWiggle] = useState(false);

  useEffect(() => {
    if (page !== 'admin') return;
    let active = true;
    const restore = async () => {
      try {
        const { createClient } = await import('@/utils/supabase/client');
        const client = createClient();
        const { data } = await client.auth.getSession();
        if (!data.session) return;
        const result = await request('GET');
        if (active) {
          setOrdersDB(result.orders);
          setAdminEmail(data.session.user.email || '');
          setIsAdminAuth(true);
        }
      } catch (error) {
        if (active)
          showToast(error instanceof Error ? error.message : 'Sesi tidak dapat dipulihkan.');
      }
    };
    void restore();
    return () => {
      active = false;
    };
  }, [page]);

  useEffect(() => {
    if (!capsule || demo) return;
    try {
      const saved = JSON.parse(localStorage.getItem(`kapsul:${capsule.slug}`) || '{}');
      setCapsuleOpenedIds(
        Array.isArray(saved.openedIds)
          ? saved.openedIds.filter((key: CardKey) => CARD_KEYS.includes(key))
          : [],
      );
      setCapsuleEnergy(
        typeof saved.energy === 'number' ? Math.max(0, Math.min(100, saved.energy)) : 40,
      );
    } catch {
      /* Unavailable storage uses in-memory progress. */
    }
    setProgressLoaded(true);
  }, [capsule, demo]);
  useEffect(() => {
    if (!capsule || demo || !progressLoaded) return;
    try {
      localStorage.setItem(
        `kapsul:${capsule.slug}`,
        JSON.stringify({ openedIds: capsuleOpenedIds, energy: capsuleEnergy }),
      );
    } catch {
      /* Progress remains available until the tab closes. */
    }
  }, [capsule, demo, progressLoaded, capsuleOpenedIds, capsuleEnergy]);
  useEffect(
    () => () => {
      if (localSong) URL.revokeObjectURL(localSong);
    },
    [localSong],
  );
  useEffect(() => {
    if (page !== 'admin' || !isAdminAuth) return;
    const refresh = () =>
      request('GET')
        .then((data) => setOrdersDB(data.orders))
        .catch((error) => showToast(error.message));
    const interval = setInterval(refresh, 15000);
    return () => clearInterval(interval);
  }, [page, isAdminAuth]);

  // 3D Envelope Sequence & Worry Shredder Overlay State
  const [envelopeSeq, setEnvelopeSeq] = useState<{
    cardKey: CardKey;
    stage: 'closed' | 'opening' | 'zooming';
  } | null>(null);
  const [activeModalCardKey, setActiveModalCardKey] = useState<CardKey | null>(null);
  const [shredderFx, setShredderFx] = useState<{
    stage: 'destroy' | 'quote';
    text: string;
    senderName: string;
    theme: ThemeMode;
  } | null>(null);

  /* -------------------- HELPERS -------------------- */
  const showToast = (text: string) => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, text }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 2700);
  };

  const spawnHearts = (e?: React.MouseEvent, theme: ThemeMode = 'pasangan', count = 10) => {
    const emojis =
      theme === 'sahabat' ? ['💖', '🫰', '🎤', '✨', '🌸'] : ['💛', '💖', '🦖', '✨', '🥰'];
    const baseX = e?.clientX ?? (typeof window !== 'undefined' ? window.innerWidth / 2 : 240);
    const baseY = e?.clientY ?? (typeof window !== 'undefined' ? window.innerHeight / 2 : 300);

    const batch = Array.from({ length: count }).map((_, i) => ({
      id: Date.now() + i + Math.random(),
      x: baseX + (Math.random() - 0.5) * 140,
      y: baseY + (Math.random() - 0.5) * 30,
      emoji: emojis[i % emojis.length],
    }));

    setHearts((prev) => [...prev, ...batch]);
    setTimeout(() => {
      const ids = new Set(batch.map((b) => b.id));
      setHearts((prev) => prev.filter((h) => !ids.has(h.id)));
    }, 1250);
  };

  const copyTextSafe = (text: string, successMessage: string) => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(text).then(
        () => showToast(successMessage),
        () => showToast('Gagal menyalin teks'),
      );
      return;
    }
    showToast(successMessage);
  };

  /* -------------------- STEP 1 HANDLERS -------------------- */
  const handlePolaroidPhotoUpload = async (slot: number, file: File | undefined) => {
    if (!file || processingPhotos[slot]) return;
    const generation = photoGeneration.current;
    setProcessingPhotos((prev) => prev.map((value, idx) => (idx === slot ? true : value)));
    try {
      const prepared = await compressPhoto(file);
      const preview = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result));
        reader.onerror = reject;
        reader.readAsDataURL(prepared);
      });
      if (generation !== photoGeneration.current) return;
      setPolaroidFiles((prev) => prev.map((value, idx) => (idx === slot ? prepared : value)));
      setDraftCards((prev) => {
        const photos = [0, 1, 2].map((idx) =>
          idx === slot ? preview : prev.special.polaroidPhotos?.[idx] || '',
        );
        return { ...prev, special: { ...prev.special, polaroidPhotos: photos } };
      });
      if (prepared !== file)
        showToast(
          `Foto #${slot + 1} dikompres dari ${(file.size / 1024 / 1024).toFixed(1)} MB menjadi ${(prepared.size / 1024 / 1024).toFixed(1)} MB.`,
        );
    } catch (error) {
      if (generation === photoGeneration.current)
        showToast(
          error instanceof Error
            ? error.message
            : 'Foto belum dapat dibaca. Pilih kembali file fotonya.',
        );
    } finally {
      if (generation === photoGeneration.current)
        setProcessingPhotos((prev) => prev.map((value, idx) => (idx === slot ? false : value)));
    }
  };

  const handleReceiptUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!['image/png', 'image/jpeg'].includes(file.type) || file.size > 5 * 1024 * 1024) {
      showToast('Pilih PNG/JPEG maksimal 5 MB.');
      return;
    }
    setReceiptFile(file);
    const reader = new FileReader();
    reader.onload = (ev) => {
      setDraftReceipt({
        url: String(ev.target?.result || ''),
        name: file.name,
      });
      showToast('Screenshot bukti transfer berhasil dimuat');
    };
    reader.readAsDataURL(file);
  };

  const handleOrderSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (busy || processingPhotos.some(Boolean)) return;
    if (!process.env.NEXT_PUBLIC_QRIS_IMAGE_URL) {
      showToast('Pembayaran belum tersedia.');
      return;
    }
    setBusy(true);
    try {
      if (!receiptFile) throw new Error('Unggah bukti transfer terlebih dahulu.');
      const special = {
        ...draftCards.special,
        polaroidTemplate: draftCards.special.polaroidTemplate || 'rose-love',
        unlockAt: draftCards.special.unlockAt
          ? new Date(draftCards.special.unlockAt).toISOString()
          : '',
        polaroidPhotos: [],
      };
      if (!validAnniversary(special))
        throw new Error('Periksa waktu buka dan keterangan Polaroid.');
      const cleanSlug = formSlug
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');
      const check = await fetch(`/api/orders?slug=${encodeURIComponent(cleanSlug)}`).then((r) =>
        r.json(),
      );
      if (check.available === false) throw new Error('URL sudah digunakan.');
      const body = new FormData();
      body.set(
        'order',
        JSON.stringify({
          slug: cleanSlug,
          theme: formTheme,
          recipientName: formRecipient.trim(),
          senderName: formSender.trim(),
          pin: formPin,
          waNumber: formWa,
          songTitle: songFile?.name || formSong,
          payerName: formPayer.trim(),
          cards: { ...draftCards, special },
          quotedPrice: pricing.price,
        }),
      );
      const upload = async (file: File, kind: string) => {
        const signResponse = await fetch('/api/uploads', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ kind, size: file.size, type: file.type }),
        });
        const signed = await signResponse.json();
        if (!signResponse.ok) throw new Error(signed.error);
        const uploadBody = new FormData();
        for (const [key, value] of Object.entries(signed.fields))
          uploadBody.set(key, String(value));
        uploadBody.set('file', file);
        const response = await fetch(
          `https://api.cloudinary.com/v1_1/${signed.cloud}/${signed.resource}/upload`,
          { method: 'POST', body: uploadBody },
        );
        const asset = await response.json();
        if (!response.ok) throw new Error('Upload gagal. Coba kembali.');
        return JSON.stringify(asset);
      };
      body.set('receipt', await upload(receiptFile, 'receipt'));
      if (songFile) body.set('audio', await upload(songFile, 'audio'));
      body.set(
        'photos',
        JSON.stringify(
          await Promise.all(
            polaroidFiles.map(async (file) =>
              file ? JSON.parse(await upload(file, 'photo')) : null,
            ),
          ),
        ),
      );
      const result = await request('POST', body);
      setConfirmation({ code: result.orderCode, slug: cleanSlug, pin: formPin });
      setConfirmationCopied(false);
      showToast(`Pesanan ${result.orderCode} diterima. Menunggu verifikasi operator.`);
      setDraftReceipt({ url: '', name: '' });
      setReceiptFile(null);
    } catch (error) {
      showToast(error instanceof Error ? error.message : 'Pesanan gagal disimpan.');
      void refreshPricing();
    } finally {
      setBusy(false);
    }
  };

  /* -------------------- STEP 2 HANDLERS -------------------- */
  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const { createClient } = await import('@/utils/supabase/client');
      const client = createClient();
      const { data, error } = await client.auth.signInWithPassword({
        email: adminEmail,
        password: adminPass,
      });
      if (error || !data.session) throw new Error('Login gagal. Periksa email dan password.');
      const result = await request('GET');
      setOrdersDB(result.orders);
      setIsAdminAuth(true);
      setAdminPass('');
    } catch (error) {
      showToast(error instanceof Error ? error.message : 'Login gagal.');
    }
  };

  const handleVerifyPayment = async (id: string) => {
    try {
      const { order } = await request('PATCH', { id, action: 'verify' });
      setOrdersDB((prev) => prev.map((o) => (o.id === id ? order : o)));
      showToast('Mutasi terverifikasi.');
    } catch (error) {
      showToast(error instanceof Error ? error.message : 'Verifikasi gagal.');
    }
  };

  const handlePublishOrder = async (order: CapsuleOrder) => {
    try {
      const result = await request('PATCH', {
        id: order.id,
        action: 'publish',
      });
      setOrdersDB((prev) => prev.map((o) => (o.id === order.id ? result.order : o)));
      showToast('Kapsul diterbitkan.');
    } catch (error) {
      showToast(error instanceof Error ? error.message : 'Publikasi gagal.');
    }
  };

  /* -------------------- STEP 3 HANDLERS -------------------- */
  const handlePressCapsulePin = async (digit: string) => {
    if (busy) return;
    if (digit === 'C') {
      setCapsulePinInput('');
      return;
    }
    if (digit === '⌫') {
      setCapsulePinInput((p) => p.slice(0, -1));
      return;
    }
    if (capsulePinInput.length >= 4) return;
    const nextPin = capsulePinInput + digit;
    setCapsulePinInput(nextPin);
    if (nextPin.length === 4) {
      setBusy(true);
      try {
        let order: CapsuleOrder;
        if (demo && capsule) {
          if (nextPin !== capsule.pin) throw new Error('PIN demo salah. Gunakan 1234.');
          order = capsule;
        } else {
          ({ order } = await request('POST', {
            slug: activeCapsuleSlug,
            pin: nextPin,
          }));
        }
        setOrdersDB([order]);
        setCapsuleUnlocked(true);
        showToast('PIN Benar! Kapsul terbuka ✨');
      } catch (error) {
        setPinError(true);
        showToast(error instanceof Error ? error.message : 'PIN tidak dapat diperiksa.');
        setTimeout(() => {
          setCapsulePinInput('');
          setPinError(false);
        }, 1200);
      } finally {
        setBusy(false);
      }
    }
  };

  const handleStartEnvelope = (cardKey: CardKey) => {
    void import('./letter-modal').catch(() => {});
    setEnvelopeSeq({ cardKey, stage: 'closed' });
  };

  const handleUnfoldEnvelope = () => {
    if (!envelopeSeq || envelopeSeq.stage !== 'closed') return;
    const targetKey = envelopeSeq.cardKey;
    setEnvelopeSeq({ cardKey: targetKey, stage: 'opening' });

    setTimeout(() => {
      setEnvelopeSeq((prev) => (prev ? { ...prev, stage: 'zooming' } : null));
    }, 740);

    setTimeout(() => {
      setEnvelopeSeq(null);
      setActiveModalCardKey(targetKey);
      setCapsuleOpenedIds((prev) => (prev.includes(targetKey) ? prev : [...prev, targetKey]));
    }, 1520);
  };

  const handleDestroyWorry = (senderName: string, theme: ThemeMode) => {
    const trimmed = capsuleWorryText.trim();
    if (!trimmed) {
      showToast('Tulis pikiran berisik terlebih dahulu');
      return;
    }
    setCapsuleWorryText('');
    setActiveModalCardKey(null);
    setShredderFx({ stage: 'destroy', text: trimmed, senderName, theme });

    setTimeout(() => {
      setShredderFx((prev) => (prev ? { ...prev, stage: 'quote' } : null));
    }, 950);

    setTimeout(() => {
      setShredderFx(null);
    }, 3300);
  };

  /* -------------------- DERIVED DATA -------------------- */
  const pendingCount = ordersDB.filter((o) => !o.payment.verified || o.status === 'pending').length;
  const paidCount =
    revenueSummary?.total_paid_customers ?? ordersDB.filter((o) => o.payment.verified).length;
  const unverifiedCount =
    revenueSummary?.pending_verification_count ??
    ordersDB.filter((o) => !o.payment.verified).length;
  const publishedCount = ordersDB.filter((o) => o.status === 'published').length;

  const deferredAdminSearch = useDeferredValue(adminSearch);
  const filteredAdminOrders = useMemo(
    () =>
      ordersDB.filter((o) => {
        if (adminFilter === 'unverified' && o.payment.verified) return false;
        if (adminFilter === 'published' && o.status !== 'published') return false;
        const q = deferredAdminSearch.trim().toLowerCase();
        if (!q) return true;
        return (
          o.slug.toLowerCase().includes(q) ||
          o.id.toLowerCase().includes(q) ||
          o.recipientName.toLowerCase().includes(q) ||
          o.senderName.toLowerCase().includes(q) ||
          o.payment.payerName.toLowerCase().includes(q)
        );
      }),
    [ordersDB, adminFilter, deferredAdminSearch],
  );

  const totalAdminPages = Math.max(1, Math.ceil(filteredAdminOrders.length / ADMIN_PAGE_SIZE));
  const safeAdminPage = Math.min(adminPage, totalAdminPages);
  const startIdx = (safeAdminPage - 1) * ADMIN_PAGE_SIZE;
  const pagedAdminOrders = filteredAdminOrders.slice(startIdx, startIdx + ADMIN_PAGE_SIZE);

  const inspectedOrder = ordersDB.find((o) => o.id === selectedOrderId) || ordersDB[0];
  const zoomedReceiptOrder = zoomedReceiptOrderId
    ? ordersDB.find((o) => o.id === zoomedReceiptOrderId) || null
    : null;

  const activeCapsuleOrder = ordersDB.find((o) => o.slug === activeCapsuleSlug) ||
    ordersDB[0] || {
      id: '',
      slug: '',
      theme: 'pasangan' as ThemeMode,
      recipientName: '',
      senderName: '',
      pin: '',
      waNumber: '',
      songTitle: '',
      cards: cloneDefaultCards(),
      status: 'pending' as OrderStatus,
      payment: { verified: false, payerName: '', amount: '', receiptUrl: '' },
      audioUrl: '',
    };
  const isPinkCapsule = activeCapsuleOrder?.theme === 'sahabat';

  const capsuleTokens = isPinkCapsule
    ? {
        bg: '#FFF5F9',
        dot: '#FBCFE8',
        cardSoft: '#FCE7F3',
        border: '#EC4899',
        borderSoft: '#F9A8D4',
        textMain: '#500724',
        textSub: '#9D174D',
        accent: '#F472B6',
        heroGrad: 'linear-gradient(135deg, #F9A8D4 0%, #F472B6 55%, #FBCFE8 100%)',
        quotes: [
          `"Minum air putih dulu ${activeCapsuleOrder.recipientName}! Biar glowing kayak center idol ✨"`,
          `"Kata ${activeCapsuleOrder.senderName}, kamu sahabat paling ikonik sedunia! 💖"`,
          `"Kalau hari ini berat, istirahat sebentar ya. Aku temenin di sini! 🎤"`,
        ],
      }
    : {
        bg: '#FFFDF5',
        dot: '#FDE68A',
        cardSoft: '#FFF9E6',
        border: '#D97706',
        borderSoft: '#FCD34D',
        textMain: '#3E2723',
        textSub: '#92400E',
        accent: '#FFD93D',
        heroGrad: 'linear-gradient(135deg, #FFD93D 0%, #FFE066 55%, #FDE047 100%)',
        quotes: [
          `"Jangan lupa minum air putih hari ini ya ${activeCapsuleOrder.recipientName}, rawr~ 💧"`,
          `"Kata ${activeCapsuleOrder.senderName}, senyum kamu favoritnya nomor satu sedunia! 💛"`,
          `"Kalau hari ini capek, istirahat sebentar nggak apa-apa kok. Nailong temenin! 🦖"`,
        ],
      };

  const cardBadgeStyles: Record<CardKey, { pill: string; text: string; emoji: string }> = {
    kangen: { pill: '#FFE4E6', text: '#9F1239', emoji: '💌' },
    capek: { pill: '#FEF3C7', text: '#92400E', emoji: '⚡' },
    lapar: { pill: '#FFEDD5', text: '#9A3412', emoji: '🍔' },
    malam: { pill: '#E0E7FF', text: '#3730A3', emoji: '🌙' },
    debat: { pill: '#FCE7F3', text: '#9D174D', emoji: '🤍' },
    special: { pill: '#FEF9C3', text: '#854D0E', emoji: '🎁' },
  };

  return {
    processingPhotos,
    resetDraftCards,
    handlePolaroidPhotoUpload,
    demo,
    step,
    confirmation,
    setConfirmationCopied,
    showToast,
    confirmationCopied,
    setDraftCards,
    formTheme,
    handleOrderSubmit,
    setFormSlug,
    setFormRecipient,
    setFormSender,
    setFormPin,
    setFormWa,
    setFormPayer,
    setFormTheme,
    formSlug,
    formRecipient,
    formSender,
    formPin,
    formWa,
    formSong,
    setFormSong,
    setSongFile,
    activeCardTab,
    setActiveCardTab,
    draftCards,
    formPayer,
    handleReceiptUpload,
    draftReceipt,
    busy,
    isAdminAuth,
    handleAdminLogin,
    adminEmail,
    setAdminEmail,
    adminPass,
    setAdminPass,
    setIsAdminAuth,
    setOrdersDB,
    setRevenueSummary,
    setZoomedReceiptOrderId,
    paidCount,
    unverifiedCount,
    revenueSummary,
    publishedCount,
    ordersDB,
    request,
    setStep,
    adminSearch,
    setAdminSearch,
    setAdminPage,
    setAdminFilter,
    adminFilter,
    pagedAdminOrders,
    inspectedOrder,
    setSelectedOrderId,
    filteredAdminOrders,
    startIdx,
    ADMIN_PAGE_SIZE,
    safeAdminPage,
    totalAdminPages,
    handleVerifyPayment,
    copyTextSafe,
    handlePublishOrder,
    activeCapsuleOrder,
    activeCapsuleSlug,
    capsuleTokens,
    capsuleUnlocked,
    pinError,
    isPinkCapsule,
    capsulePinInput,
    handlePressCapsulePin,
    capsuleOpenedIds,
    setCapsuleOpenedIds,
    setCapsuleEnergy,
    setCapsuleCustomFood,
    setCapsuleWorryText,
    setActiveModalCardKey,
    audioRef,
    setCapsuleUnlocked,
    setCapsulePinInput,
    spawnHearts,
    setHeroWiggle,
    setCapsuleQuoteIdx,
    heroWiggle,
    capsuleQuoteIdx,
    cardBadgeStyles,
    handleStartEnvelope,
    zoomedReceiptOrder,
    envelopeSeq,
    setEnvelopeSeq,
    handleUnfoldEnvelope,
    activeModalCardKey,
    capsuleCustomFood,
    capsuleEnergy,
    localSong,
    setLocalSong,
    capsuleWorryText,
    handleDestroyWorry,
    shredderFx,
    toasts,
    hearts,
    page,
    capsule,
  };
}
export type CapsuleController = ReturnType<typeof useCapsuleController>;
