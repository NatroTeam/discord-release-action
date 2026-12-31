import { testReleaseActions } from "./beta.js"

test('Workflow sends discord message', () => {
    return testReleaseActions().then(data =>
    expect(data.status).toBe(200)
    )
});