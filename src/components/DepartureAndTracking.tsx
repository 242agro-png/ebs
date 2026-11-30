import { useEffect, useState } from 'react';
import { CalendarClock, CalendarCheck2, ArrowRight } from 'lucide-react';
import { buildSimpleWhatsAppUrl } from '../utils/shipping';
import { trackEvent } from '../lib/analytics';

// Prochain chargement : 20 Décembre 2026 à 10h30 (heure de Paris)
const TARGET_DATE_MS = new Date('2026-12-20T10:30:00+01:00').getTime();

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getTimeRemaining(): TimeRemaining {
  const diff = Math.max(0, TARGET_DATE_MS - Date.now());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds };
}

export function DepartureAndTracking() {
  const [countdown, setCountdown] = useState<TimeRemaining>(() => getTimeRemaining());

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(getTimeRemaining());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const bookingUrl = buildSimpleWhatsAppUrl(
    'Bonjour EBS FRET MARITIME, je souhaite réserver ma place dans le prochain conteneur du 20 Décembre 2026 à Herblay (arrivée prévue le 24 Janvier 2027).'
  );

  return (
    <section className="bg-white border-b border-slate-200 py-10 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#0A1F44] text-white rounded-2xl p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          {/* Informations de chargement et d'arrivée */}
          <div className="lg:col-span-7 space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#FFC400]">
              <CalendarClock className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Prochain départ maritime</span>
            </div>

            <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              Prochain chargement : 20 Décembre 2026 - Herblay
            </h2>

            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/10 border border-white/15 text-sm font-semibold text-[#FFC400]">
              <CalendarCheck2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Arrivée prévue au Congo : 24 Janvier 2027</span>
            </div>

            <p className="text-sm text-slate-300">
              Dépôt des colis le samedi et dimanche de 10h30 à 17h30 au 201 Route de
              Pierrelaye, 95220 Herblay.
            </p>
          </div>

          {/* Compte à rebours + bouton de réservation */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <div
              aria-label="Compte à rebours avant le prochain chargement"
              className="grid grid-cols-4 gap-2.5 sm:gap-3"
            >
              {[
                { label: 'Jours', value: countdown.days },
                { label: 'Heures', value: countdown.hours },
                { label: 'Min', value: countdown.minutes },
                { label: 'Sec', value: countdown.seconds },
              ].map((unit) => (
                <div
                  key={unit.label}
                  className="bg-white/10 border border-white/15 rounded-xl py-3 px-2 text-center"
                >
                  <p className="font-mono text-2xl sm:text-3xl font-bold text-[#FFC400] tabular-nums leading-none">
                    {String(unit.value).padStart(2, '0')}
                  </p>
                  <p className="text-[11px] sm:text-xs text-slate-300 mt-1.5 font-medium">
                    {unit.label}
                  </p>
                </div>
              ))}
            </div>

            <a
              href={bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => void trackEvent('whatsapp_direct_click', { label: 'booking_container' })}
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 bg-[#FFC400] hover:bg-[#ffd033] text-[#0A1F44] font-bold text-sm sm:text-base rounded-xl transition-colors"
            >
              <span>Réserver ma place dans le conteneur</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
