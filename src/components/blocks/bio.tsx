import { Markdown } from '@/markdown'
import { queryProfileREADME } from '@/service'

import { Block } from './block'

export async function Bio() {
  const { repository } = await queryProfileREADME()
  const {
    object: { text },
  } = repository!

  return (
    <Block
      data-type='about'
      className='z-10 col-span-2 row-span-2 max-w-full bg-gradient-to-br from-white to-amber-50 dark:from-surface-1 dark:to-white/5 md:col-span-4 md:row-span-1 lg:col-span-2 lg:row-span-1'
    >
      <Markdown source={text} />
    </Block>
  )
}
