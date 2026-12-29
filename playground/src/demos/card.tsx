import { Avatar } from '@/components/avatar'
import { Button } from '@/components/button'
import { Card, CardBody, CardFooter, CardHeader } from '@/components/card'
import { boolProp, defineDemo, enumProp } from '../lib/demo'

export const cardDemo = defineDemo({
  component: 'Card',
  description: 'Groups related content on one surface. Pressable when the whole card opens something.',
  accessibility: "With isPressable the whole card is one button, so don't put other buttons in it.",
  props: {
    shadow: enumProp(['none', 'sm', 'md', 'lg'], 'sm'),
    isPressable: boolProp(),
    isDisabled: boolProp(),
  },
  code: (values) =>
    `<Card${values.shadow !== 'sm' ? ` shadow="${values.shadow}"` : ''}${values.isPressable ? ' isPressable' : ''}${values.isDisabled ? ' isDisabled' : ''}>\n  <CardHeader>...</CardHeader>\n  <CardBody>...</CardBody>${values.isPressable ? '' : '\n  <CardFooter>...</CardFooter>'}\n</Card>`,
  Preview: ({ values }) => (
    <Card shadow={values.shadow} isPressable={values.isPressable} isDisabled={values.isDisabled} className="w-72" onPress={() => {}}>
      <CardHeader>
        <Avatar name="Tickbase" size="sm" />
        <div className="flex flex-col">
          <span className="text-sm font-medium">Tickbase</span>
          <span className="text-xs text-foreground/50">2 hours ago</span>
        </div>
      </CardHeader>
      <CardBody>Just shipped a new component to the library. Feels good.</CardBody>
      {values.isPressable ? null : (
        <CardFooter>
          <Button size="sm" variant="light">
            Like
          </Button>
          <Button size="sm" variant="light">
            Comment
          </Button>
        </CardFooter>
      )}
    </Card>
  ),
})
