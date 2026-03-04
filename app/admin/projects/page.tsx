"use client"

import { useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Calendar } from "@/components/ui/calendar"

const formSchema = z.object({
  projectName: z.string().min(1, "Project Name is required"),
  startDate: z.date({ required_error: "Start Date is required" }),
  endDate: z.date({ required_error: "End Date is required" }),
  assigneeEmail: z.string().email("Invalid email"),
  assigneeName: z.string().min(1, "Assignee Name is required"),
})

interface Project {
  id: string
  name: string
  startDate: string
  endDate: string
  assigneeEmail: string
  assigneeName: string
}

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<boolean>(false)

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      projectName: "",
      startDate: new Date(),
      endDate: new Date(),
      assigneeEmail: "",
      assigneeName: "",
    },
  })

  useEffect(() => {
    // TODO: Replace with actual API call when endpoint is ready
    const fetchProjects = async () => {
      try {
        const response = await fetch("/api/projects")
        if (!response.ok) throw new Error("Failed to fetch projects")
        const data: Project[] = await response.json()
        setProjects(data)
      } catch (err) {
        console.error(err)
        setError("Failed to load projects")
      } finally {
        setLoading(false)
      }
    }

    fetchProjects()
  }, [])

  async function onSubmit(values: z.infer<typeof formSchema>) {
    try {
      const res = await fetch("/api/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      })
      if (!res.ok) throw new Error("Failed to create project")
      setSuccess(true)
      setError(null)
      // TODO: Update project list after successful creation
    } catch (err) {
      console.error(err)
      setError("Please enter a valid project name and assignee email")
      setSuccess(false)
    }
  }

  return (
    <div>
      <nav role="navigation" aria-label="Projects">
        <Button data-testid="project-menu">Projects</Button>
      </nav>
      <div data-testid="project-list-container">
        {loading ? (
          <p>Loading...</p>
        ) : error ? (
          <p>{error}</p>
        ) : projects.length > 0 ? (
          <ul>
            {projects.map((project) => (
              <li key={project.id}>{project.name}</li>
            ))}
          </ul>
        ) : (
          <p>No projects found</p>
        )}
      </div>
      <Button data-testid="setup-new-project-btn">Setup New Project</Button>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <FormField
            control={form.control}
            name="projectName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Project Name</FormLabel>
                <FormControl>
                  <Input data-testid="project-name-input" placeholder="Project Name" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="startDate"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Start Date</FormLabel>
                <FormControl>
                  <Calendar
                    selected={field.value}
                    onSelect={field.onChange}
                    data-testid="start-date-input"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="endDate"
            render={({ field }) => (
              <FormItem>
                <FormLabel>End Date</FormLabel>
                <FormControl>
                  <Calendar
                    selected={field.value}
                    onSelect={field.onChange}
                    data-testid="end-date-input"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="assigneeEmail"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Assignee Email</FormLabel>
                <FormControl>
                  <Input data-testid="assignee-email-input" placeholder="Assignee Email" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="assigneeName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Assignee Name</FormLabel>
                <FormControl>
                  <Input data-testid="assignee-name-input" placeholder="Assignee Name" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit" data-testid="submit-project-btn">Submit</Button>
        </form>
      </Form>
      {success && <p data-testid="success-message">Project created successfully</p>}
      {error && <p data-testid="error-message">{error}</p>}
    </div>
  )
}
