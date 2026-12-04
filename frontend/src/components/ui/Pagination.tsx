export interface PaginationProps {
  page: number;
  totalPages: number;
  total?: number;
  limit?: number;
  onPageChange: (page: number) => void;
}

const buildPages = (page: number, totalPages: number): number[] => {
  const windowSize = 5;
  let start = Math.max(1, page - Math.floor(windowSize / 2));
  const end = Math.min(totalPages, start + windowSize - 1);
  start = Math.max(1, end - windowSize + 1);

  return Array.from({ length: end - start + 1 }, (_, index) => start + index);
};

export const Pagination = ({ page, totalPages, total, limit, onPageChange }: PaginationProps) => {
  if (totalPages <= 1 && total === undefined) return null;

  const from = total === 0 || limit === undefined ? 0 : (page - 1) * limit + 1;
  const to = limit === undefined || total === undefined ? 0 : Math.min(page * limit, total);
  const pages = buildPages(page, Math.max(totalPages, 1));

  return (
    <div className="pagination">
      <span className="pagination-info">
        {total !== undefined && limit !== undefined
          ? `Showing ${from}–${to} of ${total}`
          : `Page ${page} of ${Math.max(totalPages, 1)}`}
      </span>
      <div className="pagination-controls">
        <button
          type="button"
          className="pagination-page"
          onClick={() => onPageChange(page - 1)}
          disabled={page <= 1}
          aria-label="Previous page"
        >
          ‹
        </button>
        {pages.map((pageNumber) => (
          <button
            key={pageNumber}
            type="button"
            className={`pagination-page ${pageNumber === page ? 'active' : ''}`}
            onClick={() => onPageChange(pageNumber)}
            aria-current={pageNumber === page ? 'page' : undefined}
          >
            {pageNumber}
          </button>
        ))}
        <button
          type="button"
          className="pagination-page"
          onClick={() => onPageChange(page + 1)}
          disabled={page >= totalPages}
          aria-label="Next page"
        >
          ›
        </button>
      </div>
    </div>
  );
};

export default Pagination;
