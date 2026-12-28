import { useEffect, useRef } from 'react'

import type { TypedChildProps } from './typed'

export const TypedContent = (props: TypedChildProps) => {
  const { children, onRendered } = props
  const ref = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    ref.current?.scrollIntoView({ behavior: 'smooth' })

    const id = window.setTimeout(() => {
      onRendered?.()
    }, 1500)
    return () => {
      window.clearTimeout(id)
    }
    // eslint-disable-next-line
  }, [])

  return (
    <div ref={ref} className='p-4 text-inherit'>
      {children}
    </div>
  )
}
