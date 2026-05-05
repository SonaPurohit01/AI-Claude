import { test, expect } from '@playwright/test';

test.describe('TodoMVC App', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://demo.playwright.dev/todomvc/#/');
    // Clear any existing todos
    await page.evaluate(() => localStorage.clear());
    await page.reload();
  });

  const getTodoInput = (page) => page.getByPlaceholder('What needs to be done?');

  const addTodo = async (page, todoText) => {
    const input = getTodoInput(page);
    await input.fill(todoText);
    await input.press('Enter');
  };

  test('should add a single todo item successfully', async ({ page }) => {
    const todoText = 'Playwright exercise needs to be completed';
    
    await addTodo(page, todoText);

    // ASSERTION 1: Verify todo item appears in the list
    const todoItem = page.getByRole('listitem').filter({ hasText: todoText });
    await expect(todoItem).toBeVisible();

    // ASSERTION 2: Verify todo text is correctly displayed
    await expect(todoItem).toContainText(todoText);

    // ASSERTION 3: Verify todo has an unchecked checkbox
    const checkbox = todoItem.getByRole('checkbox');
    await expect(checkbox).not.toBeChecked();
  });

  test('should add multiple todo items to the list', async ({ page }) => {
    const todos = [
      'Playwright test needs to be completed',
      'Claude prompt exercise needs to be completed',
      'Claude refactor exercise needs to be completed'
    ];

    for (const todo of todos) {
      await addTodo(page, todo);
    }

    // ASSERTION 1: Verify all todo items are visible in the list
    const todoList = page.getByRole('list');
    const listItems = todoList.getByRole('listitem');
    await expect(listItems).toHaveCount(todos.length);

    // ASSERTION 2: Verify each todo text appears in the list
    for (const todo of todos) {
      const todoItem = page.getByRole('listitem').filter({ hasText: todo });
      await expect(todoItem).toBeVisible();
    }
  });

  test('should mark a todo item as complete', async ({ page }) => {
    const todoText = 'Playwright test needs to be completed';
    
    await addTodo(page, todoText);
    
    const todoItem = page.getByRole('listitem').filter({ hasText: todoText });
    const checkbox = todoItem.getByRole('checkbox');

    // ASSERTION 1: Verify checkbox starts as unchecked
    await expect(checkbox).not.toBeChecked();

    // Mark as complete
    await checkbox.check();

    // ASSERTION 2: Verify checkbox is now checked
    await expect(checkbox).toBeChecked();

    // ASSERTION 3: Verify completed todo has 'completed' class styling
    await expect(todoItem).toHaveClass(/completed/);

    // ASSERTION 4: Verify todo item text still appears after completion
    await expect(todoItem).toContainText(todoText);
  });

  test('should verify todo input is cleared after adding item', async ({ page }) => {
    const todoText = 'Test todo item';
    const input = getTodoInput(page);

    await addTodo(page, todoText);

    // ASSERTION 1: Verify input field is empty after adding todo
    await expect(input).toHaveValue('');

    // ASSERTION 2: Verify input field is ready for next entry
    await expect(input).toBeFocused();
  });
});