// components/LeadForm.tsx
// Formulaire de pré-qualification avec validation Zod + React Hook Form

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useRouter } from 'next/router';
import { trackLead } from '@/lib/pixel';
import type { LeadInput } from '@/pages/api/leads';

// ── Schéma (dupliqué côté client pour la validation en temps réel) ─
const schema = z.object({
  restaurant_name: z.string().min(2, 'Veuillez renseigner le nom du restaurant'),
  manager_name: z.string().min(2, 'Veuillez renseigner votre nom'),
  address: z.string().min(5, "Veuillez renseigner l'adresse"),
  city: z.string().min(2, 'Veuillez renseigner la ville'),
  specialty: z.string().min(2, 'Veuillez renseigner votre spécialité'),
  phone: z
    .string()
    .regex(/^(\+33|0)[1-9](\d{2}){4}$/, 'Format : 06 12 34 56 78'),
  email: z.string().email('Adresse email invalide'),
});

type FormData = z.infer<typeof schema>;

// ── Champs ──────────────────────────────────────────────────────────
const fields: {
  name: keyof FormData;
  label: string;
  placeholder: string;
  type?: string;
  colSpan?: boolean;
}[] = [
  {
    name: 'restaurant_name',
    label: 'Nom du restaurant',
    placeholder: 'Le Bistrot du Coin',
    colSpan: true,
  },
  {
    name: 'manager_name',
    label: 'Nom du gérant',
    placeholder: 'Jean Dupont',
  },
  {
    name: 'specialty',
    label: 'Spécialité culinaire',
    placeholder: 'Cuisine française, italienne, japonaise…',
  },
  {
    name: 'address',
    label: 'Adresse',
    placeholder: '12 rue de la Paix',
  },
  {
    name: 'city',
    label: 'Ville',
    placeholder: 'Paris',
  },
  {
    name: 'phone',
    label: 'Téléphone',
    placeholder: '06 12 34 56 78',
    type: 'tel',
  },
  {
    name: 'email',
    label: 'Email professionnel',
    placeholder: 'contact@monrestaurant.fr',
    type: 'email',
    colSpan: true,
  },
];

// ── Composant ───────────────────────────────────────────────────────
export default function LeadForm() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    setServerError('');

    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        throw new Error('Erreur serveur');
      }

      // ── Tracking Meta Pixel : événement Lead ──
      trackLead({
        city: data.city,
        specialty: data.specialty,
      });

      // ── Redirection vers la page de prise de RDV ──
      router.push('/rendez-vous');
    } catch {
      setServerError(
        'Une erreur est survenue. Veuillez réessayer ou nous contacter directement.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="space-y-5"
      id="lead-form"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {fields.map((field) => (
          <div
            key={field.name}
            className={field.colSpan ? 'md:col-span-2' : ''}
          >
            <label
              htmlFor={field.name}
              className="block text-sm font-medium text-white/70 mb-1.5"
            >
              {field.label}
              <span className="text-brand-500 ml-0.5">*</span>
            </label>
            <input
              id={field.name}
              type={field.type ?? 'text'}
              placeholder={field.placeholder}
              className={`form-input ${errors[field.name] ? 'error' : ''}`}
              autoComplete={field.type === 'email' ? 'email' : undefined}
              {...register(field.name)}
            />
            {errors[field.name] && (
              <p className="mt-1 text-xs text-red-400">
                {errors[field.name]?.message}
              </p>
            )}
          </div>
        ))}
      </div>

      {/* Message d'erreur serveur */}
      {serverError && (
        <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-sm text-red-400">
          {serverError}
        </div>
      )}

      {/* RGPD */}
      <p className="text-xs text-white/30 leading-relaxed">
        En soumettant ce formulaire, vous acceptez d&apos;être contacté par
        DBVISION concernant votre candidature en tant que partenaire.
        Conformément au RGPD, vous pouvez exercer vos droits à tout moment.
      </p>

      <button
        type="submit"
        disabled={isSubmitting}
        className="btn-primary w-full text-base disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100"
      >
        {isSubmitting ? (
          <>
            <span className="inline-block w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            Envoi en cours…
          </>
        ) : (
          <>
            Je veux développer mon CA
            <svg
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </>
        )}
      </button>
    </form>
  );
}
