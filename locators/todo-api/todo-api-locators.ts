import { Page } from '@playwright/test';
import { CommonLocators } from '../common-locators';

export class TodoApiLocators extends CommonLocators {
    // API Endpoints (relative paths - baseURL is configured in playwright.config.ts)
    public readonly endpoints = {
        todos: '/todos.php',
        todo: '/todo.php',
        reset: '/reset.php'
    };

    constructor(page: Page) {
        super(page);
    }

    protected initializeLocators(): void {
        // No UI locators needed for API testing
    }
}
