import {CLINIC_INFO} from '../data/clinicContent';
import {ConsultationForm} from '../components/ConsultationForm';
import {ContactLocationSection} from '../components/ContactLocationSection';

interface ContactPageProps {
  initialServiceId?: string;
}

export function ContactPage({initialServiceId}: ContactPageProps) {
  return (
    <div className="bg-[#F6F9FB]">
      {/* Page Header */}
      <section className="border-b border-[#DAE4EC] bg-white pb-12 pt-12 lg:pb-14 lg:pt-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-[#0E6B8A]">Contact & Appointments</p>
            <h1 className="mt-3 font-display text-[clamp(2.1rem,3.6vw,3.15rem)] font-medium leading-[1.15] tracking-tight text-[#0B2538]">
              Get in touch with {CLINIC_INFO.name}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#4A5F70] sm:text-lg">
              Submit a consultation request using the form below or contact the front desk directly.
              Our staff will confirm availability with you before an appointment is finalized.
            </p>
          </div>
        </div>
      </section>

      {/* Main Split: Form + Contact Details/Map */}
      <section className="py-12 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <ConsultationForm initialServiceId={initialServiceId} />
            </div>

            <div className="lg:col-span-5">
              <ContactLocationSection compact />
              <div className="mt-6 rounded-xl border border-[#DAE4EC] bg-white p-6 text-xs leading-relaxed text-[#4A5F70]">
                <p className="font-semibold text-[#0B2538]">Urgent Eye Symptoms</p>
                <p className="mt-1.5">{CLINIC_INFO.emergencyNote}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
