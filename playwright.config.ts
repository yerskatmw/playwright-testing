import {defineConfig, devices} from '@playwright/test';
import {defineBddConfig, cucumberReporter} from 'playwright-bdd';

const bddTestDir = defineBddConfig({
    features: 'tests/features/**/*.feature',
    steps: 'tests/steps/**/*.ts',
});

export default defineConfig({
    testDir: './tests',
    fullyParallel: true,/* Run tests in files in parallel */
    forbidOnly: !!process.env.CI,/* Fail the build on CI if you accidentally left test.only in the source code. */
    retries: process.env.CI ? 2 : 0,    /* Retry on CI only */
    workers: process.env.CI ? 1 : undefined,/* Opt out of parallel tests on CI. */
    /* Reporter to use. See https://playwright.dev/docs/test-reporters */
    reporter: [
        ['html'],
        /* Cucumber 风格的报告（替代 cucumber-html-reporter） */
        cucumberReporter('html', {outputFile: 'cucumber_reports/report.html'}),
        cucumberReporter('json', {outputFile: 'cucumber_reports/report.json'}),
    ],
    /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
    use: {
        // baseURL: 'http://localhost:3000', /* Base URL to use in actions like `await page.goto('')`. */
        trace: 'on-first-retry', /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
        headless: true, /* 有头模式：执行时自动打开浏览器窗口，而不是后台 headless 运行 */
    },

    /* Configure projects for major browsers */
    projects: [
        {
            /* BDD 项目：运行由 .feature 文件生成的测试 */
            name: 'bdd',
            testDir: bddTestDir,
            timeout: 120_000, /* 调大超时，给"人工手动过验证码"步骤留足 60 秒（默认 30 秒不够） */
            use: {
                ...devices['Desktop Chrome'],
                headless: false,
                launchOptions: {
                    args: ['--enable-features=HappyEyeballsV3'],
                },
            },
        },
        {
            name: 'chromium',
            use: {
                ...devices['Desktop Chrome'],
                browserName: 'chromium',
                headless: false,
                launchOptions: {
                    // 本机 IPv6 到部分站点（如 google.com）不通，Chromium 默认优先 IPv6 且
                    // 回退不佳，导致 net::ERR_SOCKET_NOT_CONNECTED。Happy Eyeballs V3
                    // 让连接失败时快速回退到 IPv4。
                    args: ['--enable-features=HappyEyeballsV3'],
                },
            },
        },
        //
        // {
        //   name: 'firefox',
        //   use: { ...devices['Desktop Firefox'] },
        // },
        //
        // {
        //   name: 'webkit',
        //   use: { ...devices['Desktop Safari'] },
        // },
        /* Test against mobile viewports. */
        // {
        //   name: 'Mobile Chrome',
        //   use: { ...devices['Pixel 5'] },
        // },
        // {
        //   name: 'Mobile Safari',
        //   use: { ...devices['iPhone 12'] },
        // },
        /* Test against branded browsers. */
        // {
        //   name: 'Microsoft Edge',
        //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
        // },
        // {
        //   name: 'Google Chrome',
        //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
        // },
    ]

    /* Run your local dev server before starting the tests */
    // webServer: {
    //   command: 'npm run start',
    //   url: 'http://localhost:3000',
    //   reuseExistingServer: !process.env.CI,
    // },
});
