export default function Newsletter() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-2 mb-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-purple-100 text-sm">1st</span>
            <h3 className="font-semibold text-slate-900">1st of Month</h3>
          </div>
          <ul className="space-y-2 text-sm text-slate-600">
            <li className="flex items-start gap-2">
              <span className="text-purple-500 mt-0.5">&#9679;</span>
              New inventory highlights
            </li>
            <li className="flex items-start gap-2">
              <span className="text-purple-500 mt-0.5">&#9679;</span>
              Seasonal promotions
            </li>
            <li className="flex items-start gap-2">
              <span className="text-purple-500 mt-0.5">&#9679;</span>
              Credit Union Sale events and specials
            </li>
          </ul>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-2 mb-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-purple-100 text-sm">15th</span>
            <h3 className="font-semibold text-slate-900">15th of Month</h3>
          </div>
          <ul className="space-y-2 text-sm text-slate-600">
            <li className="flex items-start gap-2">
              <span className="text-purple-500 mt-0.5">&#9679;</span>
              Community spotlight
            </li>
            <li className="flex items-start gap-2">
              <span className="text-purple-500 mt-0.5">&#9679;</span>
              Service tips and reminders
            </li>
            <li className="flex items-start gap-2">
              <span className="text-purple-500 mt-0.5">&#9679;</span>
              Customer stories and trade value trends
            </li>
          </ul>
        </div>
      </div>

      {/* Compliance */}
      <div className="rounded-xl bg-amber-50 border border-amber-200 p-5">
        <h3 className="font-semibold text-amber-900 mb-3 flex items-center gap-2">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
          </svg>
          CAN-SPAM Compliance Checklist
        </h3>
        <div className="grid gap-2 sm:grid-cols-2">
          {[
            "Unsubscribe link in footer of every email",
            "Opt-out requests honored within 14 days (target: same day)",
            "Physical mailing address included",
            "\"From\" address is monitored / replies accepted",
            "Consider double opt-in for customers in CA and MA",
            "No deceptive subject lines",
            "No messages outside 8 AM - 8 PM local time",
            "Tekion capacity: 10,000 mass emails/month",
          ].map((item) => (
            <label key={item} className="flex items-start gap-2 text-sm text-amber-800 cursor-pointer">
              <input type="checkbox" className="mt-0.5 rounded border-amber-300" />
              <span>{item}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}
