import { Link, useLocation, useParams } from "react-router";
import { CheckCircle2, BookOpen, Truck, ArrowRight, ShieldCheck, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function OrderSuccess() {
  const { orderId } = useParams();
  const location = useLocation();
  const orderState = location.state || {};

  const {
    totalAmount = 0,
    paidAmount = 0,
    dueAmount = 0,
    paymentMethod = "full",
    items = [],
    shippingAddress = null,
  } = orderState;

  const isSoftcopyItem = (item: any) => {
    const type = item?.copyType || item?.book?.copyType || "";
    return type.toLowerCase().includes("soft") || type.toLowerCase().includes("ebook");
  };

  const softcopyItems = items.filter((item: any) => isSoftcopyItem(item));
  const hardcopyItems = items.filter((item: any) => !isSoftcopyItem(item));

  return (
    <div className="py-6 space-y-6 max-w-4xl mx-auto">
      {/* Top Order Confirmation Card */}
      <div className="bg-white rounded-2xl border border-gray-100 p-8 shadow-sm text-center">
        <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircle2 className="w-10 h-10" />
        </div>
        <h1 className="text-2xl font-bold text-gray-900 mb-1">Thank You! Order Confirmed</h1>
        <p className="text-xs text-gray-500 mb-5">
          Order Reference: <strong className="font-mono text-gray-800 text-sm">{orderId}</strong>
        </p>

        {/* Financial Summary Pill */}
        <div className="inline-flex flex-wrap items-center justify-center gap-4 bg-gray-50 border border-gray-100 px-6 py-2.5 rounded-xl text-xs">
          <div className="text-left">
            <span className="text-gray-400 block text-[10px]">Total Order</span>
            <strong className="text-gray-900 font-bold">৳{totalAmount}</strong>
          </div>
          <div className="h-6 w-px bg-gray-200" />
          <div className="text-left">
            <span className="text-gray-400 block text-[10px]">Paid Online</span>
            <strong className="text-emerald-600 font-bold">৳{paidAmount}</strong>
          </div>
          <div className="h-6 w-px bg-gray-200" />
          <div className="text-left">
            <span className="text-gray-400 block text-[10px]">Due on Delivery</span>
            <strong className={dueAmount > 0 ? "text-amber-700 font-bold" : "text-gray-900 font-bold"}>
              ৳{dueAmount}
            </strong>
          </div>
        </div>
      </div>

      {/* Dual Fulfillment View */}
      <div className="space-y-6">
        {/* Section 1: Digital eBooks Fulfillment */}
        {softcopyItems.length > 0 && (
          <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-gray-100">
              <div className="flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-gray-900" />
                <h2 className="font-bold text-lg text-gray-900">Digital eBooks Access</h2>
              </div>
              {paymentMethod !== "cod" ? (
                <span className="text-xs bg-emerald-50 text-emerald-700 border border-emerald-100 px-2.5 py-0.5 rounded-lg font-semibold">
                  Instant Access Ready
                </span>
              ) : (
                <span className="text-xs bg-amber-50 text-amber-700 border border-amber-200 px-2.5 py-0.5 rounded-lg font-semibold">
                  Pending COD Delivery
                </span>
              )}
            </div>

            {paymentMethod !== "cod" ? (
              <div className="p-3.5 bg-blue-50/80 border border-blue-200/70 rounded-xl text-xs text-blue-900 mb-4 flex items-center gap-2.5">
                <ShieldCheck className="w-4 h-4 text-blue-600 shrink-0" />
                <p className="leading-relaxed">
                  <strong className="font-semibold text-blue-950">Instant Digital Access:</strong> Your digital eBooks are unlocked in your library. You can read them online or download offline copies.
                </p>
              </div>
            ) : (
              <div className="p-3.5 bg-amber-50/80 border border-amber-200/70 rounded-xl text-xs text-amber-900 mb-4 flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-amber-700 shrink-0" />
                <p className="leading-relaxed">
                  <strong className="font-semibold text-amber-950">COD Verification:</strong> Digital eBooks will be activated automatically once the courier delivers your parcel.
                </p>
              </div>
            )}

            <div className="divide-y divide-gray-100">
              {softcopyItems.map((item: any) => {
                const title = item.book?.title || item.title || "eBook";
                const image = item.book?.image || item.image;
                return (
                  <div key={item.id || item._id} className="py-3.5 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      {image && <img src={image} alt={title} className="w-12 h-16 object-cover rounded-lg flex-shrink-0" />}
                      <div>
                        <h4 className="text-xs font-bold text-gray-900">{title}</h4>
                        <span className="text-[11px] text-blue-600 font-semibold">Digital Edition (PDF / ePub)</span>
                      </div>
                    </div>
                    {paymentMethod !== "cod" && (
                      <Link to="/books/purchased">
                        <Button size="sm" variant="outline" className="rounded-xl text-xs h-8 cursor-pointer border-gray-200">
                          Read / Download
                        </Button>
                      </Link>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Section 2: Physical Parcel & Courier Tracking */}
        {hardcopyItems.length > 0 && (
          <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-gray-100">
              <div className="flex items-center gap-2">
                <Truck className="w-5 h-5 text-gray-900" />
                <h2 className="font-bold text-lg text-gray-900">Physical Parcel & Shipping</h2>
              </div>
              <span className="text-xs bg-blue-50 text-blue-600 border border-blue-100 px-2.5 py-0.5 rounded-lg font-semibold">
                Processing Shipment
              </span>
            </div>

            {dueAmount > 0 && (
              <div className="p-3.5 bg-amber-50/80 border border-amber-200/70 rounded-xl text-xs text-amber-950 mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Truck className="w-4 h-4 text-amber-700 shrink-0" />
                  <span>Please keep exact cash ready for the courier agent upon parcel delivery.</span>
                </div>
                <strong className="text-sm font-bold text-amber-800">৳{dueAmount} Due</strong>
              </div>
            )}

            {shippingAddress && (
              <div className="p-3.5 rounded-xl bg-gray-50/50 border border-gray-100 text-xs text-gray-600 space-y-1 mb-4">
                <p className="font-bold text-gray-900">Courier Shipping Destination:</p>
                <p><strong className="text-gray-700">Recipient:</strong> {shippingAddress.fullName} ({shippingAddress.phone})</p>
                <p><strong className="text-gray-700">Address:</strong> {shippingAddress.streetAddress}, {shippingAddress.city === "dhaka" ? "Inside Dhaka" : "Outside Dhaka"}</p>
              </div>
            )}

            <div className="divide-y divide-gray-100">
              {hardcopyItems.map((item: any) => {
                const title = item.book?.title || item.title || "Book";
                const image = item.book?.image || item.image;
                const qty = item.quantity || 1;
                return (
                  <div key={item.id || item._id} className="py-3.5 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      {image && <img src={image} alt={title} className="w-12 h-16 object-cover rounded-lg flex-shrink-0" />}
                      <div>
                        <h4 className="text-xs font-bold text-gray-900">{title}</h4>
                        <span className="text-[11px] text-gray-500 font-medium">Quantity: {qty} • Printed Hardcopy</span>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-gray-900">৳{(item.price || item.book?.hardPrice || 0) * qty}</span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Bottom Navigation Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
          <Link to="/books/purchased" className="w-full sm:flex-1">
            <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3.5 rounded-xl shadow-md shadow-blue-500/20 text-xs cursor-pointer">
              Go to My Purchased Books
              <ArrowRight className="w-4 h-4 ml-1.5" />
            </Button>
          </Link>
          <Link to="/books" className="w-full sm:flex-1">
            <Button variant="outline" className="w-full rounded-xl py-3.5 text-xs font-semibold cursor-pointer border-gray-200">
              Continue Shopping
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}

