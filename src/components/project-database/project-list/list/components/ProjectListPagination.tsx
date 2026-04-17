import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
  PaginationEllipsis,
} from "@/components/ui/pagination";

interface ProjectListPaginationProps {
  currentPage: number;
  pageCount: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  isFetching?: boolean;
  onPageChange: (page: number) => void;
}

function getPaginationNumbers(
  currentPage: number,
  pageCount: number
): Array<number | "..."> {
  const pages: Array<number | "..."> = [];
  const maxPagesToShow = 7;
  const siblingCount = 1;

  if (pageCount <= maxPagesToShow) {
    for (let i = 1; i <= pageCount; i++) {
      pages.push(i);
    }
    return pages;
  }

  pages.push(1);

  const leftSibling = Math.max(currentPage - siblingCount, 2);
  const rightSibling = Math.min(currentPage + siblingCount, pageCount - 1);

  if (leftSibling > 2) {
    pages.push("...");
  }

  for (let i = leftSibling; i <= rightSibling; i++) {
    pages.push(i);
  }

  if (rightSibling < pageCount - 1) {
    pages.push("...");
  }

  pages.push(pageCount);
  return pages;
}

export function ProjectListPagination({
  currentPage,
  pageCount,
  hasNextPage,
  hasPreviousPage,
  isFetching,
  onPageChange,
}: ProjectListPaginationProps) {
  const pages = getPaginationNumbers(currentPage, pageCount);

  return (
    <div className="pt-6">
      <Pagination>
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious
              onClick={() => onPageChange(currentPage - 1)}
              className={
                !hasPreviousPage || isFetching
                  ? "pointer-events-none opacity-50"
                  : "cursor-pointer"
              }
            />
          </PaginationItem>

          {pages.map((page, index) => (
            <PaginationItem key={`${page}-${index}`}>
              {page === "..." ? (
                <PaginationEllipsis />
              ) : (
                <PaginationLink
                  onClick={() => onPageChange(page as number)}
                  isActive={currentPage === page}
                  className="cursor-pointer"
                >
                  {page}
                </PaginationLink>
              )}
            </PaginationItem>
          ))}

          <PaginationItem>
            <PaginationNext
              onClick={() => onPageChange(currentPage + 1)}
              className={
                !hasNextPage || isFetching
                  ? "pointer-events-none opacity-50"
                  : "cursor-pointer"
              }
            />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </div>
  );
}
