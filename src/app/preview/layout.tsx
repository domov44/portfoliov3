import PreviewIndicator from '../components/ui/PreviewIndicator';

export default function PreviewLayout({ children }) {
  return (
    <>
      {children}
      <PreviewIndicator />
    </>
  );
}
