import { Pagination } from '@mantine/core';
import { useState } from 'react';

export default function PaginationComp() {
  const [activePage, setPage] = useState(1);
   console.log(activePage);
  return <Pagination value={activePage} onChange={setPage} total={10} size="sm" />;
}
