import { test, expect } from "@playwright/test"

test.describe("Admin Project Management", () => {
  test("Admin views project list", async ({ page }) => {
    await page.goto("/admin/projects")

    // Wait for content
    await expect(page.getByTestId("project-list-container")).toBeVisible()

    // Check list
    const list = page.getByTestId("project-list-container")
    await expect(list).toBeVisible()
  })

  test("Admin sets up a new project", async ({ page }) => {
    await page.goto("/admin/projects")

    // Click setup new project button
    await page.getByTestId("setup-new-project-btn").click()

    // Fill form using getByTestId
    await page.getByTestId("project-name-input").fill("New Project")
    await page.getByTestId("start-date-input").click()
    await page.getByRole('button', { name: '1' }).click() // Select start date
    await page.getByTestId("end-date-input").click()
    await page.getByRole('button', { name: '1' }).click() // Select end date
    await page.getByTestId("assignee-email-input").fill("john.doe@example.com")
    await page.getByTestId("assignee-name-input").fill("John Doe")

    // Submit
    await page.getByTestId("submit-project-btn").click()

    // Assert result
    await expect(page.getByTestId("success-message")).toBeVisible()
  })

  test("Admin attempts to setup a project with invalid data", async ({ page }) => {
    await page.goto("/admin/projects")

    // Click setup new project button
    await page.getByTestId("setup-new-project-btn").click()

    // Fill form with invalid data
    await page.getByTestId("project-name-input").fill("")
    await page.getByTestId("start-date-input").click()
    await page.getByRole('button', { name: '1' }).click() // Select start date
    await page.getByTestId("end-date-input").click()
    await page.getByRole('button', { name: '1' }).click() // Select end date
    await page.getByTestId("assignee-email-input").fill("invalid-email")
    await page.getByTestId("assignee-name-input").fill("John Doe")

    // Submit
    await page.getByTestId("submit-project-btn").click()

    // Assert error message
    await expect(page.getByText("Please enter a valid project name and assignee email")).toBeVisible()
  })
})
