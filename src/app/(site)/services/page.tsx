// The repair clinic's list page, where the menu's "Services" link goes. It lists every clinic
// with a link to its own page. Until an editor adds a clinic in /admin, it says so honestly and
// explains what the clinic will be, instead of showing an empty page.
import type { Metadata } from 'next'
import { getPayload } from 'payload'
import { ButtonLink } from '@/components/site/ButtonLink'
import { FramedCard } from '@/components/site/FramedCard'
import { Notice } from '@/components/site/Notice'
import { PageTitle } from '@/components/site/PageTitle'
import { formatWhen } from '@/lib/format'
import config from '@/payload.config'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Maintenance & Repairs',
  description: 'Discover the car maintenance and repair services offered by Garage Website.',
}

type Props = {
  searchParams: Promise<{
    carType?: string
  }>
}

export default async function ServicesPage({ searchParams }: Props) {
  const { carType } = await searchParams
  const payload = await getPayload({ config })

  const carTypes = (
    await payload.find({
      collection: 'car-types',
      sort: 'name',
      depth: 0,
      limit: 100,
    })
  ).docs

  const selectedCarType = carTypes.find((type) => type.slug === carType)

  const clinics = (
    await payload.find({
      collection: 'clinics',
      sort: '-createdAt',
      depth: 0,
      limit: 20,
      where: selectedCarType
        ? {
            carTypes: {
              in: [selectedCarType.id],
            },
          }
        : {},
    })
  ).docs

  return (
    <div className="pb-6">
      <PageTitle
        title="Maintenance & Repairs"
        intro="Discover our car maintenance and repair services. We help you keep your car safe and reliable."
      />

      <form method="get" action="/services" className="mb-6 grid max-w-3xl gap-3">
        <label htmlFor="carType" className="font-semibold">
          Filter by car type
        </label>

        <select
          id="carType"
          name="carType"
          defaultValue={selectedCarType?.slug ?? ''}
          className="h-11 rounded-md border border-current bg-background px-3"
        >
          <option value="">All car types</option>
          {carTypes.map((type) => (
            <option key={type.id} value={type.slug}>
              {type.name}
            </option>
          ))}
        </select>

        <div className="flex flex-wrap gap-3">
          <button
            type="submit"
            className="rounded-md bg-ink px-4 py-2 font-semibold text-white"
          >
            Apply filter
          </button>

          {selectedCarType && (
            <ButtonLink href="/services">Clear filter</ButtonLink>
          )}
        </div>
      </form>

      {clinics.length === 0 ? (
        <Notice tone="warning" label="Our services" className="max-w-3xl">
          <p className="font-heading text-xl font-extrabold">
            No services found
          </p>
          <p>
            {selectedCarType
              ? 'There are currently no services available for this car type.'
              : 'Contact us to discuss your car needs and arrange an appointment.'}
          </p>
        </Notice>
      ) : (
        <ul className="grid max-w-3xl gap-block">
          {clinics.map((clinic) => (
            <li key={clinic.id} className="grid">
              <FramedCard
                title={clinic.name}
                href={`/services/${clinic.slug}`}
                accent="coral"
                headingLevel="h2"
              >
                <p className="font-semibold">{formatWhen(clinic)}</p>
                <p>{clinic.summary}</p>
                <ButtonLink
                  href={`/services/${clinic.slug}`}
                  className="w-fit"
                >
                  Book a time slot
                </ButtonLink>
              </FramedCard>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}