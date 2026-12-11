import { Suspense } from "react"
import OfferConfigurator from "./OfferConfigurator"

export function generateStaticParams() {
  return [{ slug: "iphone-18-pro" }, { slug: "redmi-17-pro" }]
}

async function OfferContent({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  return <OfferConfigurator slug={slug} />
}

export default function OfferPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  return (
    <Suspense fallback={<main className="offer-page" />}>
      <OfferContent params={params} />
    </Suspense>
  )
}
