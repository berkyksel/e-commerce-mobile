export function ApiError({ message }: { message: string }) {
  return (
    <div role="alert" className="rounded-2xl border border-clay/20 bg-white/70 p-8 text-center">
      <p className="font-medium">Ürünlere şu anda ulaşılamıyor.</p>
      <p className="mt-2 text-sm text-ink/60">{message}</p>
      <p className="mt-3 text-xs text-ink/50">API sunucusunun ve veritabanının çalıştığını kontrol edin.</p>
    </div>
  );
}
