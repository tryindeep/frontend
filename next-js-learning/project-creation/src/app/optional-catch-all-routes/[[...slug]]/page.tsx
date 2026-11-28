import React from 'react'

export default async function OptionalCatchAllRoutes
(
    {
        params,
      }: {
        params: Promise<{ slug ?: string[] }>;
      }
) {
    const slug = await params;
  console.log(slug);
  return (
    <div>
        OptionalCatchAllRoutes

    </div>
  )
}
