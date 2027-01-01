import type { Metadata } from "next"
import {
  buildBreadcrumbSchema,
  buildOrganizationSchema,
  buildPageMetadata,
  buildWebPageSchema,
} from "@/lib/seo"
import { JsonLd } from "@/components/seo/json-ld"

export const metadata: Metadata = buildPageMetadata({
  title: "Clinic Terms & Booking Guidelines | Tru Glow Hyderabad",
  description: "Read the clinical treatment guidelines, refund policies, package validity terms, and booking conditions at Tru Glow Hair & Skin Clinic in Hyderabad.",
  keywords: "Tru Glow terms and conditions, package validity, clinical guidelines Hyderabad, Tru Glow clinic policy",
  path: "/terms",
  ogImage: "/hero-slide-1.webp",
  ogImageAlt: "Tru Glow Hair & Skin Clinic Hyderabad terms and patient guidelines",
})

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <JsonLd
        data={buildWebPageSchema({
          path: "/terms",
          name: "Clinic Terms & Booking Guidelines | Tru Glow Hyderabad",
          description:
            "Read the clinical treatment guidelines, refund policies, package validity terms, and booking conditions at Tru Glow Hair & Skin Clinic in Hyderabad.",
          pageType: "WebPage",
        })}
      />
      <JsonLd data={buildOrganizationSchema()} />
      <JsonLd
        data={buildBreadcrumbSchema(
          [
            { name: "Home", path: "/" },
            { name: "Terms & Conditions", path: "/terms" },
          ],
          "/terms"
        )}
      />
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-md p-8 md:p-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8">Terms & Conditions</h1>
          
          <div className="prose prose-lg max-w-none">
            <p className="text-gray-600 mb-6">
              <strong>ON SALES ORDER BEING ISSUED OTC IN CLINIC.</strong>
            </p>

            <ol className="space-y-6 text-gray-700 mb-8">
              <li className="flex gap-3">
                <span className="font-semibold text-amber-600">1.</span>
                <span>All prices are inclusive of GST, wherever applicable.</span>
              </li>
              
              <li className="flex gap-3">
                <span className="font-semibold text-amber-600">2.</span>
                <span>
                  Payments can be made via Cash (As per Income Tax Regulations) / online transfer / Debit Card / Credit Card / UPI Payments / Demand Draft / Cheque in favor of Tru Glow. In case of cheque payments, treatments will be initiated only after confirmation of payment credited to our account.
                </span>
              </li>
              
              <li className="flex gap-3">
                <span className="font-semibold text-amber-600">3.</span>
                <span>Treatments are rendered only to the extent of the amount paid towards the package.</span>
              </li>
              
              <li className="flex gap-3">
                <span className="font-semibold text-amber-600">4.</span>
                <span>All treatments are non-refundable.</span>
              </li>
              
              <li className="flex gap-3">
                <span className="font-semibold text-amber-600">5.</span>
                <span>
                  In case a patient is unable to continue treatment because of medical issues, the same will be reviewed by the Medical Review Committee and only in cases of documented medical co-morbidities, a credit note may be given for the unutilized amount which can be utilized towards customer referrals / any other packages / treatments / products etc.
                </span>
              </li>
              
              <li className="flex gap-3">
                <span className="font-semibold text-amber-600">6.</span>
                <span>All credit notes and gift vouchers will have to be fully utilized within one year of their issuance.</span>
              </li>
              
              <li className="flex gap-3">
                <span className="font-semibold text-amber-600">7.</span>
                <span>
                  Exchange shall be done only in the case of defective products and has to be done within ten (10) days of purchase, along with a valid copy of the purchase receipt. Exchange of products is only permissible at the same clinic location from where the purchase was made. In other cases, exchange can be given only if the product is unopened, unused, and in its original packaging and within ten (10) days of purchase.
                </span>
              </li>
              
              <li className="flex gap-3">
                <span className="font-semibold text-amber-600">8.</span>
                <span>Products bought under discount / promotional schemes cannot be exchanged.</span>
              </li>
              
              <li className="flex gap-3">
                <span className="font-semibold text-amber-600">9.</span>
                <span>
                  Any disputes arising from these terms and conditions or the treatments provided shall be resolved amicably. If unresolved, they will be subject to the jurisdiction of the courts in Hyderabad, Telangana.
                </span>
              </li>
              
              <li className="flex gap-3">
                <span className="font-semibold text-amber-600">10.</span>
                <span>For further reference, please retain the original receipt issued to you for any product or treatment.</span>
              </li>
              
              <li className="flex gap-3">
                <span className="font-semibold text-amber-600">11.</span>
                <span>
                  By availing our services, you agree to the above terms and conditions. Further, we reserve the right to alter / modify any terms and conditions at any point of time without assigning any reason or intimation whatsoever.
                </span>
              </li>
              
              <li className="flex gap-3">
                <span className="font-semibold text-amber-600">12.</span>
                <span>
                  By using the website and/or filling up the enquiry form at truglow.co.in or our promotional landing pages, you authorize us to contact you via email or phone call, SMS or WhatsApp. We may call you to schedule appointments, offer you our services for treatment you have opted for, and send you promotional offers running at our clinics. Additionally, irrespective of the fact that you have registered yourself under DND or DNC or NCPR service, you still authorize us to send you SMS or give you a call for the above-mentioned purposes.
                </span>
              </li>
            </ol>

            <div className="mt-12 pt-8 border-t border-gray-200">
              <p className="text-gray-600 mb-4">
                For feedback or concerns, please write to us at <a href="mailto:truglowcs@gmail.com" className="text-amber-600 hover:text-amber-700">truglowcs@gmail.com</a>
              </p>
            </div>

            <div className="mt-8 pt-8 border-t border-gray-200">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Contact Information</h2>
              <div className="space-y-4 text-gray-700">
                <p><strong>Tru Glow</strong></p>
                <div className="space-y-2">
                  <p><strong>Manikonda Branch:</strong> Tru Glow, Alkapur Township, Manikonda, Hyderabad, Telangana 500075</p>
                  <p><strong>HITEC City Branch:</strong> Tru Glow, 1st floor, SMR Vinay Technopolis, beside Google Office, HITEC City, Hyderabad, Kothaguda, Telangana 500084</p>
                </div>
                <p><strong>Email:</strong> <a href="mailto:truglowcs@gmail.com" className="text-amber-600 hover:text-amber-700">truglowcs@gmail.com</a></p>
                <p><strong>Phone:</strong> <a href="tel:+917799427273" className="text-amber-600 hover:text-amber-700">+91 7799427273</a>, <a href="tel:+917799127273" className="text-amber-600 hover:text-amber-700">+91 7799127273</a></p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

