'use client';
import { useId, useRef } from 'react';
import DatePicker from 'react-datepicker';
import { id as indonesian } from 'date-fns/locale/id';
import Select from './select';
import { Calendar, Clock, X } from './icons';

function TimeFields({
  value = '00:00',
  onChange,
}: {
  value?: string;
  onChange?: (time: string) => void;
}) {
  const [hours, minutes] = value.split(':');
  return (
    <div className="date-time-fields">
      <span className="date-time-caption">
        <Clock className="w-3 h-3" />
        Jam Buka
      </span>
      <div className="date-time-values">
        <Select
          label="Jam"
          value={hours}
          onChange={(hour) => onChange?.(`${hour}:${minutes}`)}
          options={Array.from({ length: 24 }, (_, idx) => {
            const value = String(idx).padStart(2, '0');
            return { value, label: value };
          })}
        />
        <span aria-hidden="true">:</span>
        <Select
          label="Menit"
          value={minutes}
          onChange={(minute) => onChange?.(`${hours}:${minute}`)}
          options={Array.from({ length: 60 }, (_, idx) => {
            const value = String(idx).padStart(2, '0');
            return { value, label: value };
          })}
        />
      </div>
    </div>
  );
}

export default function DateTimePicker({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) {
  const fieldId = useId();
  const picker = useRef<DatePicker>(null);
  const parsed = value ? new Date(value) : null;
  const selected = parsed && Number.isFinite(parsed.getTime()) ? parsed : null;
  return (
    <div className="date-time-picker">
      <label htmlFor={fieldId} className="block text-xs font-medium mb-1">
        Tanggal & Jam Kapsul Terbuka
      </label>
      <div className="date-time-control">
        <DatePicker
          ref={picker}
          id={fieldId}
          selected={selected}
          onChange={(date: Date | null) => onChange(date ? date.toISOString() : '')}
          locale={indonesian}
          dateFormat="dd MMMM yyyy, HH:mm"
          showTimeInput
          timeInputLabel=""
          customTimeInput={<TimeFields />}
          shouldCloseOnSelect={false}
          calendarStartDay={0}
          popperPlacement="bottom-start"
          showPopperArrow={false}
          calendarClassName="capsule-calendar"
          previousMonthAriaLabel="Bulan sebelumnya"
          nextMonthAriaLabel="Bulan berikutnya"
          ariaDescribedBy={`${fieldId}-help`}
          renderCustomHeader={({ date, decreaseMonth, increaseMonth }) => (
            <div className="date-time-month-nav">
              <button type="button" aria-label="Bulan sebelumnya" onClick={decreaseMonth}>
                ‹
              </button>
              <span>
                {new Intl.DateTimeFormat('id-ID', { month: 'long', year: 'numeric' }).format(date)}
              </span>
              <button type="button" aria-label="Bulan berikutnya" onClick={increaseMonth}>
                ›
              </button>
            </div>
          )}
          customInput={
            <button type="button" className="date-time-trigger">
              <Calendar className="w-3.5 h-3.5 text-rose-500 shrink-0" />
              {selected ? (
                <span className="date-time-value">
                  {new Intl.DateTimeFormat('id-ID', {
                    dateStyle: 'medium',
                  }).format(selected)}{' '}
                  ·{' '}
                  <span className="font-mono">
                    {String(selected.getHours()).padStart(2, '0')}:
                    {String(selected.getMinutes()).padStart(2, '0')}
                  </span>
                </span>
              ) : (
                <span className="date-time-placeholder">Pilih tanggal & jam buka...</span>
              )}
            </button>
          }
        >
          <div className="date-time-footer">
            <button
              type="button"
              onClick={() => {
                const tomorrow = new Date();
                tomorrow.setDate(tomorrow.getDate() + 1);
                tomorrow.setHours(0, 0, 0, 0);
                onChange(tomorrow.toISOString());
              }}
            >
              Besok 00:00
            </button>
            <button type="button" onClick={() => picker.current?.setOpen(false)}>
              Selesai
            </button>
          </div>
        </DatePicker>
        {selected && (
          <button
            type="button"
            aria-label="Hapus jadwal kunci"
            className="date-time-clear"
            onClick={() => {
              onChange('');
              picker.current?.setOpen(false);
            }}
          >
            <X className="w-3 h-3" />
          </button>
        )}
      </div>
      <p id={`${fieldId}-help`} className="text-[11px] text-zinc-500 mt-1">
        Mengikuti zona waktu perangkatmu. Kosongkan untuk langsung terbuka.
      </p>
    </div>
  );
}
