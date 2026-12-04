export interface LoaderProps {
  label?: string;
  fullScreen?: boolean;
}

export const Loader = ({ label = 'Loading…', fullScreen = false }: LoaderProps) => (
  <div className={`loader ${fullScreen ? 'loader-fullscreen' : ''}`.trim()} role="status">
    <div className="spinner" aria-hidden="true" />
    <span>{label}</span>
  </div>
);

export default Loader;
