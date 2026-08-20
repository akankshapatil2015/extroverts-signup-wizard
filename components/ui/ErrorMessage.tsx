export default function ErrorMessage({ message }: { message: string }) {
  return (
    <div
      role='alert'
      className='rounded-2xl border border-red-400/20 bg-red-400/8 px-4 py-3 text-sm text-red-200'
    >
      ⚠ {message}
    </div>
  );
}
