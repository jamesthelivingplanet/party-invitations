import CarSpinner from "./car-spinner";

const checker = "repeating-conic-gradient(#111 0% 25%, #fff 0% 50%) 50% / 28px 28px";

/** Loading state for the Invitation page and the Shared link page: the checkered flag frame with the car spinner. */
export default function InvitationLoading() {
  return (
    <main className="min-h-screen bg-page text-paper">
      <div className="h-7" style={{ background: checker }} />
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="text-page-muted [&_span]:!text-page-muted">
          <CarSpinner size={140} />
        </div>
      </div>
      <div className="h-7" style={{ background: checker }} />
    </main>
  );
}
