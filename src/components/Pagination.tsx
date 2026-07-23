'use client';

import React from 'react';
import Link from 'next/link';
import styled from 'styled-components';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  basePath: string;
}

const getPageNumbers = (currentPage: number, totalPages: number) => {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  if (currentPage <= 4) {
    return [1, 2, 3, 4, 5, '...', totalPages];
  }

  if (currentPage >= totalPages - 3) {
    return [1, '...', totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1, totalPages];
  }

  return [
    1,
    '...',
    currentPage - 1,
    currentPage,
    currentPage + 1,
    '...',
    totalPages,
  ];
};

const PaginationContainer = styled.nav`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 8px;
  margin: 2rem 0;
  flex-wrap: wrap;
`;

const PageLink = styled(Link)<{ $active?: boolean; $disabled?: boolean }>`
  display: flex;
  justify-content: center;
  align-items: center;
  min-width: 36px;
  height: 36px;
  padding: 0 12px;
  border-radius: 4px;
  font-size: 14px;
  font-weight: 500;
  text-decoration: none;
  transition: all 0.2s ease-in-out;
  border: 1px solid ${({ $active }) => ($active ? 'var(--primary-color, #0A2647)' : '#e2e8f0')};
  background-color: ${({ $active }) => ($active ? 'var(--primary-color, #0A2647)' : '#ffffff')};
  color: ${({ $active, $disabled }) => {
    if ($active) return '#ffffff';
    if ($disabled) return '#94a3b8';
    return 'var(--text-color, #2C3333)';
  }};

  pointer-events: ${({ $disabled }) => ($disabled ? 'none' : 'auto')};
  cursor: ${({ $disabled }) => ($disabled ? 'default' : 'pointer')};

  &:hover {
    background-color: ${({ $active, $disabled }) => {
      if ($disabled) return '#ffffff';
      if ($active) return 'var(--primary-color, #0A2647)';
      return '#f1f5f9';
    }};
    border-color: ${({ $active, $disabled }) => {
      if ($disabled) return '#e2e8f0';
      if ($active) return 'var(--primary-color, #0A2647)';
      return '#cbd5e1';
    }};
  }
`;

const Ellipsis = styled.span`
  display: flex;
  justify-content: center;
  align-items: center;
  min-width: 36px;
  height: 36px;
  color: #64748b;
`;

export default function Pagination({
  currentPage,
  totalPages,
  basePath,
}: PaginationProps) {
  if (totalPages <= 0) {
    return null;
  }

  const pages = getPageNumbers(currentPage, totalPages);

  const prevLink = currentPage === 2 ? basePath : `${basePath}?page=${currentPage - 1}`;
  const nextLink = `${basePath}?page=${currentPage + 1}`;

  return (
    <PaginationContainer aria-label="Pagination Navigation">
      <PageLink
        href={prevLink}
        $disabled={currentPage === 1}
        aria-disabled={currentPage === 1}
      >
        Previous
      </PageLink>

      {pages.map((page, index) => {
        if (page === '...') {
          return <Ellipsis key={`ellipsis-${index}`}>&hellip;</Ellipsis>;
        }

        const pageNum = page as number;
        const href = pageNum === 1 ? basePath : `${basePath}?page=${pageNum}`;
        const isActive = pageNum === currentPage;

        return (
          <PageLink
            key={pageNum}
            href={href}
            $active={isActive}
            aria-current={isActive ? 'page' : undefined}
          >
            {pageNum}
          </PageLink>
        );
      })}

      <PageLink
        href={nextLink}
        $disabled={currentPage === totalPages}
        aria-disabled={currentPage === totalPages}
      >
        Next
      </PageLink>
    </PaginationContainer>
  );
}
