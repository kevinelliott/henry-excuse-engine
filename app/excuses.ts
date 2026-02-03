export type Category = 'deadline' | 'bug' | 'test' | 'deploy' | 'meeting' | 'code-review';

export interface ExcuseCategory {
  id: Category;
  name: string;
  emoji: string;
  color: string;
}

export const categories: ExcuseCategory[] = [
  { id: 'deadline', name: 'Missed Deadline', emoji: '⏰', color: 'from-red-500 to-orange-500' },
  { id: 'bug', name: 'Production Bug', emoji: '🐛', color: 'from-green-500 to-emerald-500' },
  { id: 'test', name: 'Failing Tests', emoji: '🧪', color: 'from-purple-500 to-pink-500' },
  { id: 'deploy', name: 'Deployment Issue', emoji: '🚀', color: 'from-blue-500 to-cyan-500' },
  { id: 'meeting', name: 'Skipped Meeting', emoji: '📅', color: 'from-yellow-500 to-amber-500' },
  { id: 'code-review', name: 'Delayed Review', emoji: '👀', color: 'from-indigo-500 to-violet-500' },
];

export const excuses: Record<Category, string[]> = {
  deadline: [
    "The requirements were a moving target. I was aiming for a feature, but the spec kept evolving into a different product entirely.",
    "I could have finished on time, but I chose to do it right instead of doing it twice.",
    "The deadline assumed I wouldn't discover 47 edge cases that nobody documented.",
    "I was blocked by a dependency that was blocked by another team that was blocked by a third team who's on PTO until next quarter.",
    "Time zones are hard. When you said 'end of day Friday,' I assumed you meant my Friday, which is their Monday.",
    "The task was 90% done three weeks ago. The remaining 10% turned out to be 90% of the work.",
    "I underestimated how long it would take to understand the existing code. The previous developer used what I can only describe as 'abstract expressionism.'",
    "Stack Overflow was down for maintenance during my most productive hours.",
    "I was waiting for clarity, and clarity was waiting for a meeting, and the meeting was waiting for everyone's calendar to align. We're now in 2025.",
    "The feature was ready, but then I noticed a typo in a comment, and that led me down a refactoring rabbit hole that made the code 3x better but also 3x later.",
    "I spent two days debugging only to find it was a caching issue. It's always a caching issue.",
    "The estimate was based on the assumption that the API would work as documented. It did not.",
    "I accidentally mass-deleted my branch. Git reflog saved my code but not my timeline.",
    "My rubber duck took a mental health day and I couldn't debug without him.",
    "The senior dev who wrote the original code is on sabbatical and the code is in a dialect of JavaScript that hasn't been spoken since 2017.",
  ],
  bug: [
    "It's not a bug, it's an undocumented feature that users have come to rely on.",
    "The bug only reproduces on machines running while Mercury is in retrograde.",
    "Technically, the code is working exactly as written. The problem is that it was written wrong.",
    "This bug has been in production for 3 years. At this point, fixing it would break the workflows of people who have adapted to its behavior.",
    "The bug was introduced by a cosmic ray bit-flip. Statistically improbable but theoretically possible, so I'm going with that.",
    "It works on my machine. It also works on staging. Production is apparently haunted.",
    "The user was holding the button wrong.",
    "This is actually a security feature that prevents users from doing the thing they're trying to do.",
    "The bug is in the third-party library. I've opened an issue. They haven't responded since 2019.",
    "The database returned a null where we expected a value. We trusted the database. The database betrayed us.",
    "This edge case requires the user to have exactly 7 items in their cart, logged in from Chrome on Windows 7, on a Tuesday. I couldn't have predicted this.",
    "The bug was caused by a race condition that only occurs at scale. Our staging environment has 3 users.",
    "Someone changed the date format three services upstream and it cascaded down like a waterfall of broken timestamps.",
    "It's working correctly in every timezone except the one the CEO lives in.",
    "The floating-point precision gods demanded a sacrifice and chose our invoice calculations.",
  ],
  test: [
    "The tests are passing locally. CI is having a moment.",
    "Those aren't test failures, they're test opinions. And I respectfully disagree.",
    "The test is flaky because it depends on time, and time is an illusion.",
    "I wrote the tests after I wrote the code, so technically the tests are wrong, not the implementation.",
    "The test database has achieved sentience and is rebelling against our data fixtures.",
    "Someone committed directly to main and now the tests are failing for everyone. I'm not saying who but their initials are on the git blame.",
    "The test passes when you run it individually but fails in the suite. They have personal beef.",
    "These tests were written by someone who no longer works here, and they test things we no longer do.",
    "The mocks are mocking me. Specifically, they're returning undefined when I clearly told them not to.",
    "It's a race condition in the test, not the code. The test is too fast for its own good.",
    "The snapshot tests failed because I improved the UI. They're punishing me for making things prettier.",
    "The coverage dropped because I deleted dead code. I'm being penalized for cleaning up.",
    "End-to-end tests failed because the test user's trial expired. In production.",
    "The tests assume the API returns errors in English. The API has started responding in French on Tuesdays.",
    "The test expected '200 OK' but got '200 ok'. Case sensitivity is a feature, not a bug.",
  ],
  deploy: [
    "The deployment worked. Everything worked. Then AWS had an 'event' and now nothing works.",
    "I deployed on Friday because I like to live dangerously and hate my weekend.",
    "The rollback failed because the rollback was never tested. We test deployments, not undeployments.",
    "Kubernetes decided my pods were too happy and needed to be rescheduled for character development.",
    "The deployment succeeded but the health check failed because the health check endpoint has a bug. It's fine. Everything is fine.",
    "Someone let the SSL certificate expire. That someone was me. I blame the calendar notification I definitely set.",
    "The deployment pipeline timed out because npm decided to audit every package for vulnerabilities at 3am.",
    "Docker pulled the wrong version because we used 'latest' like optimists.",
    "The deployment was green but the feature flag was red. Feature flags: protecting you from your own success.",
    "The environment variable was set correctly everywhere except the one place that matters.",
    "CDN cache invalidation failed, so users are experiencing 'vintage mode' with yesterday's code.",
    "The database migration ran twice because the deployment script thought it was clever.",
    "Load balancer health checks passed while the app was still warming up. Users got the cold version.",
    "We deployed to the wrong region. Canada now has our Europe features.",
    "The deploy worked but the secrets got rotated mid-deploy. It's like trying to unlock your house while someone changes the locks.",
  ],
  meeting: [
    "My calendar said the meeting was optional. I opted.",
    "I was in a meeting about the meeting you're asking about. Very meta.",
    "I had a conflict with a more important meeting about a less important topic.",
    "I was on mute the whole time so I contributed exactly as much as I would have in person.",
    "The meeting invite didn't have an agenda, so I assumed my presence wasn't critical.",
    "I joined late, and by late I mean I saw the recording was available and decided that was good enough.",
    "I was debugging a production issue. The meeting was about documentation. Production won.",
    "My 'focus time' block was finally being respected, and I didn't want to discourage that behavior.",
    "I was in the wrong timezone mentally. Physically I was here, spiritually I was in tomorrow.",
    "The meeting was scheduled during my lunch. I chose violence. And lunch.",
    "I thought it was a sync but it was a sync-up, which is apparently different and more important.",
    "I declined to protect my deep work time. The deep work was scrolling Twitter, but the principle stands.",
    "I was waiting for the pre-meeting to end before joining the meeting. The pre-meeting went long.",
    "I assumed someone would send notes. Nobody sent notes. Nobody ever sends notes.",
    "I was there in spirit, and by spirit I mean Slack status said 'in a meeting.'",
  ],
  'code-review': [
    "I'm still reviewing it. The code is complex. By complex I mean I need to understand what it does before I pretend to have opinions.",
    "I left a review but it was all nitpicks. I'm working up to the real feedback.",
    "I'm waiting for the author to respond to my first comment before I reveal my other 47 concerns.",
    "The PR is too big to review. I need smaller PRs, but to make smaller PRs they need to finish this one first. We're at an impasse.",
    "I approved it philosophically but not practically. The tests need to pass first.",
    "I was going to review it but then I saw it touched the authentication code and decided to let someone braver go first.",
    "My feedback would require significant refactoring, and I don't want to be that person this close to release.",
    "I clicked 'Request changes' by accident and now I have to find something to change.",
    "The diff is 2,000 lines. I reviewed the first 100 and extrapolated my approval from there.",
    "I'm reviewing it, but every time I understand one part, another part stops making sense.",
    "I left comments but GitHub says they're 'pending.' They've been pending for 3 days. I think they're committed to pending.",
    "I marked it 'needs work' but really it needs a different architecture, and that's a conversation, not a comment.",
    "I requested changes, then the author rebased, and now my comments are on deleted lines. Ghost feedback.",
    "The code is fine. The variable names hurt my soul, but the code is fine.",
    "I'll review it right after I finish this one other thing. The one other thing is everything else.",
  ],
};

export function getRandomExcuse(category?: Category): { excuse: string; category: ExcuseCategory } {
  const cat = category 
    ? categories.find(c => c.id === category)!
    : categories[Math.floor(Math.random() * categories.length)];
  
  const categoryExcuses = excuses[cat.id];
  const excuse = categoryExcuses[Math.floor(Math.random() * categoryExcuses.length)];
  
  return { excuse, category: cat };
}
