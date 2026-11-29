import { Metadata } from 'next'
import Link from 'next/link'
import React from 'react'



export const  metadata : Metadata = {
    title : "Static MetaData example  ",
    description : "This is my example of writing meta data "
}

export default function StaticMetaDataExample() {

  const examples = [
    {
        id : "1" ,  name : "One"
    },

    {
        id : "2" ,  name : "Two"
    },

    {
        id : "3" ,  name : "Three"
    }
  ]
  return (
    <div>
        <h1>Static Meta Data Example </h1>
        {
            examples.map((e) => (
                <li key={e.id}>
                    <Link href={`/static-metadata-example/${e.id}`}>{e.name}</Link>
                </li>
            ))
        }
    </div>
  )
}
