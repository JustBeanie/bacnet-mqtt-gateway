// bacnet_client.test.js mocks node-schedule, so this suite covers the real
// library with the patched cron-parser 5 underneath it.
const { scheduleJob } = require('node-schedule');

describe('node-schedule with cron-parser 5', () => {
    let job;

    afterEach(() => {
        if (job) job.cancel();
        job = null;
        jest.useRealTimers();
    });

    test('fires a cron job at each scheduled time', () => {
        jest.useFakeTimers({ now: new Date(2026, 0, 5, 7, 58, 0) });
        const callback = jest.fn();
        job = scheduleJob('*/5 * * * *', callback);

        jest.advanceTimersByTime(60 * 1000);
        expect(callback).not.toHaveBeenCalled();
        jest.advanceTimersByTime(60 * 1000);
        expect(callback).toHaveBeenCalledTimes(1);
        jest.advanceTimersByTime(5 * 60 * 1000);
        expect(callback).toHaveBeenCalledTimes(2);
    });

    test('evaluates expressions in local time', () => {
        jest.useFakeTimers({ now: new Date(2026, 0, 5, 7, 58, 0) });
        job = scheduleJob('30 9 * * *', () => {});
        expect(job.nextInvocation().getTime()).toBe(new Date(2026, 0, 5, 9, 30, 0).getTime());
    });

    test.each(['nonsense', '99 * * * *', '0 0 31 2 *'])('rejects %s', (expression) => {
        job = scheduleJob(expression, () => {});
        expect(job).toBeNull();
    });
});
