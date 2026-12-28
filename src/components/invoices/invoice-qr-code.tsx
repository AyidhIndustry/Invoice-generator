import React from 'react'
import { Invoice } from '@/schemas/invoice.schema'
import { buildInvoiceQrPayload, QRBuildOptions } from '@/lib/build-invoice-qr'
import { buildQrImage } from '@/lib/qr-image'

type Props = {
  invoice: Invoice
  size?: number
  showCaption?: boolean
  caption?: string
  payloadOptions?: QRBuildOptions
  className?: string
}

export default function InvoiceQRCode({
  invoice,
  size = 120,
  payloadOptions,
  className = '',
}: Props) {
  // build payload (JSON by default)
  const payload = buildInvoiceQrPayload(invoice, payloadOptions)
  return (
    <div className={`flex flex-col items-center ${className}`}>
      <div className="p-1 border border-black inline-block">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={buildQrImage(payload)}
          width={size}
          height={size}
          alt="Invoice QR code"
        />
      </div>
    </div>
  )
}
