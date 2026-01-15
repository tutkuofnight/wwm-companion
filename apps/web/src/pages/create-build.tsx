import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useTRPC } from "@/lib/trpc"
import { useMutation } from '@tanstack/react-query';

export default function CreateBuild() {
  const trpc = useTRPC()
  const createBuild = useMutation(trpc.builds.save.mutationOptions())

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    const name = formData.get("name") as string
    createBuild.mutate({ name })
    console.log("data sended")
  }
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <Input name="name" placeholder="Build Name" />
        <Button>Save Build</Button>
      </form>
    </div>
  )
}