---
title: 'Just a second'
date: '2017-07-01T11:28:09+03:00'
status: publish
author: Yehuda
excerpt: 'Just one second separates 03:14:07 from 03:14:08 on January 19, 2038. That shouldn''t matter to anyone. But if you''re a Unix and time geek like me, that date should set off alarm bells right away.'
ogImage: 'img/2017/07/raspberry-pi-open-sprinkler.jpg'
type: post
---
**Update (2026):** I finally got the sprinkler Pi ready for 2038, and it didn't take a 64-bit CPU. The whole story is in [Just a second, again](/en/blog/2026/12/just-a-second-again/).

Just one second separates 03:14:07 from 03:14:08 on January 19, 2038. That shouldn't matter to anyone. But if you're a Unix and time geek like me, that date should set off alarm bells right away.

Why? Because at that second, exactly 2,147,483,648 (2³¹) seconds will have passed since 00:00:00 on January 1, 1970. And a 32-bit Linux machine can't represent that time.

Try running this on the nearest Linux machine:

```bash
date --date='@2147483647'
```

Or this on BSD-based systems (like macOS):

```bash
date -r 2147483647
```

That should work fine. But add one more second (change the 7 to an 8), and you might see something like this:

![2038 on 32 bit Linux ](/img/2017/07/Unix-date-32-bit.jpg)

On a 64-bit machine, on the other hand, you get the right answer:

![2038 on 64 bit Linux ](/img/2017/07/Unix-date-64-bit.jpg)

So why bring this up now, and why should I care about something that's more than 20 years away?

First, because time flies. 20 years sounds like a lot, but look around the room and you'll spot plenty of appliances that have been running for 20 years or more. Add the fact that nearly every device today, from light bulbs to TVs, is connected to the internet, and every new gadget bought today could be another time bomb being set. And that's before we get to planes, hospitals, cars (would you get into a self-driving car in 2038?), traffic lights and elevators.

The first screenshot above, for example, was taken on the Raspberry Pi that runs the sprinkler system in my garden.

![Raspberry Pi with Open Sprinkler ](/img/2017/07/raspberry-pi-open-sprinkler.jpg)

Will it make it to 2038? Maybe. So far I've replaced my sprinkler controller about once every 10 years. The first one died when its battery leaked. The second still worked, but I wanted one I could program over the network instead of through a clunky control panel. Luckily, January 19 falls in winter, so I'll have a few good months to find a replacement if I need one.

And why is this on my mind right now? Because tomorrow (July 2, 2017) the seconds counter passes 1.499 billion, and two weeks later (July 14) it passes 1.5 billion.

The clock is ticking…

<figure class="text-center p-4 border-slate-600	border-2">
<pre class="to-be-replaced-by-time-ticker text-2xl">
</pre>
</figure>
