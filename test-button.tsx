import { Button } from "@/components/ui/button"
import Link from "next/link"

export function Test() {
  return <Button render={<Link href="/" />}>Test</Button>
}
