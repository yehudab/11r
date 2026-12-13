---
title: 'Just a second, again'
date: '2026-12-12T15:00:00.000+02:00'
status: publish
author: Yehuda
type: post
path: just-a-second-again
excerpt: 'Nine and a half years ago I wrote about the second between 03:14:07 and 03:14:08 on January 19, 2038, and about the sprinkler computer in my garden that would not live to see it. The clock has kept ticking since, and it was time to defuse the bomb. It turns out you don''t need a 64-bit computer to do it.'
ogImage: 'img/2026/12/y2k38-64-bit-sprinkler.png'
---
Almost a decade ago I wrote [a post about the second](/en/blog/2017/07/just-a-second/) that comes after 03:14:07 on January 19, 2038. That's when the Unix seconds counter passes 2³¹, and 32-bit Linux machines lose track of time. My example was the Raspberry Pi that runs the sprinklers in my garden, and I wondered whether it would make it to 2038.

The Pi itself is alive and well in 2026, and shows no sign of quitting. Its operating system is another story. When I wrote that post, the big day was "a little over 20 years" away. Now it's a little over 11, and the counter is about to pass 1.8 billion.

This time I had help. Claude did most of the work at the keyboard, and I handled whatever needed hands, passwords or decisions.

## What we were dealing with

I asked Claude to find the Pi on my home network and see what was running on it. Here's what it found:

- A Raspberry Pi Zero W, with a 32-bit ARMv6 CPU, an OpenSprinkler Pi board on top, and a 4GB SD card that was 91% full.
- Raspbian 8 "Jessie" from 2017, with kernel 4.4 and glibc 2.19.
- OpenSprinkler 2.1.7 from April 2017, started by an old init.d script.

And the test from the old post failed just like it did back then:

```
$ date --date='@2147483648'
date: invalid date '@2147483648'
```

## 64 bit? Not quite

The obvious fix is to switch to a 64-bit system. But as Claude pointed out, the Pi Zero W has a 32-bit CPU, so no 64-bit version of Raspberry Pi OS will run on it. I could have replaced the hardware, but it turns out I didn't need to.

The problem was never the CPU. It's the size of `time_t`, the type Linux uses to store time. On 32-bit systems it was 32 bits for years, and changing it breaks compatibility with every library that passes a time value through its API. Debian did it anyway: in the [t64 transition](https://www.debian.org/releases/trixie/release-notes/whats-new.en.html#bit-time-t-abi-transition), it rebuilt hundreds of libraries with a 64-bit `time_t`, 32-bit architectures included. The result shipped in Debian 13 "Trixie", and in the Raspberry Pi OS built on it. So Claude suggested Raspberry Pi OS Lite (32-bit), based on Trixie, and I agreed.

Why Jessie and Trixie? Every Debian release is named after a Toy Story character. Jessie is the red-headed cowgirl from Toy Story 2, and Trixie is the blue triceratops from Toy Story 3. So to save my sprinkler computer from the future, we traded a cowgirl for a dinosaur. And Debian's unstable release is always called Sid, after the kid next door who pulls toys apart. Someone over there really knows how to pick names.

## The upgrade

1. **Backup.** I put an SSH key on the Pi (that took the old password), and had Claude copy the software folder, the data files and all the logs to my computer.
2. **Export the settings.** I exported the settings from the OpenSprinkler web interface (Export Configuration). Don't skip this: the new version of the software can't read 2.1.7's settings files.
3. **A new card.** Claude installed Raspberry Pi Imager, and I used it to write Raspberry Pi OS Lite (32-bit) to a new 32GB high-endurance SD card, with the Wi-Fi and user already set up. The old card stays in a drawer, in case I need to roll back.
4. **A fixed address.** The Pi kept getting a new IP address after power cuts, so I asked Claude to find out why. It had no reservation on the router, and the router forgets its leases whenever it restarts. Claude added a reservation in the router's settings.
5. **The swap.** Claude pulled the logs one last time, stopped the old software and shut the Pi down cleanly. Then I swapped the card and powered it back on.
6. **Test first.** Before installing anything, I had Claude make sure time really was 64-bit now:

```
$ date --date='@2147483648'
Tue 19 Jan 03:14:08 UTC 2038
```

To see what C programs see, I asked Claude to write [a small test program](https://gist.github.com/yehudab/8ad3a1ec248dcf1c755f4a1b8fb8cfe8) that prints the size of `time_t` and formats 2³¹−1 and the second after it, and to run it on both systems. On the old Jessie:

```
sizeof(time_t) = 4 bytes (32 bits)
2147483648  ->  Fri 13 Dec 1901 20:45:52 UTC
FAIL
```

So one second after 2038, it's December 1901. And on the new Trixie:

![2038 on 32 bit Linux with 64 bit time_t](/img/2026/12/y2k38-64-bit-sprinkler.png)

As Claude found, Raspbian's gcc defines `_TIME_BITS=64` by default, so anything you compile on the machine gets a 64-bit `time_t` for free.

7. **The software.** Claude updated the system, downloaded the source for OpenSprinkler 2.2.1 (from November 2026) and built it on the Pi with `build.sh ospi`. The script installs the dependencies, enables I2C, compiles (about 10 minutes on a Pi Zero) and sets up a systemd service.
8. **Import the settings.** I imported the settings file through the new web interface. For a moment it looked like the watering programs were gone. But when Claude checked the data files, all 9 programs were there: they're just disabled for the winter, and the interface hides disabled programs. The device password isn't included in the export (on purpose), so I reset it by hand.
9. **Test the valves.** I ran each of the 4 valves in use (2 lawns and 2 drip lines) by hand for a minute, and stood in the garden to watch them open. All of them worked.
10. **Restart.** Finally, Claude checked that everything comes back after a reboot. OpenSprinkler was up again in about 2 minutes, and the phone app connected to the usual address without any changes.

## What Claude found along the way

- **The software needed it too.** I asked Claude to check the OpenSprinkler code for 2038 problems. The code stores time as an unsigned `uint32_t`, which is good until 2106. But for calendar math it converts to `time_t` and calls `gmtime`/`localtime`. With a 32-bit `time_t`, dates in 2038 would have jumped back to 1901 and the watering schedule would have gone haywire. With 64 bits it all works, and the software is good until 2106. So the OS upgrade saves the software too.
- **NTP was fine.** NTP has its own rollover in 2036, so I asked Claude to check that as well. Claude wrote a fake NTP server that hands out dates in 2036 and 2038. Jessie's old ntp handled it correctly. The one that failed was the sntp built into macOS, which decided it was about 126 years earlier, back in 1900. The weak link was `time_t`, not the time sync.

## So can we sleep easy now?

Until 2106, at least as far as the sprinkler computer goes. But the lesson from 2017 holds: this upgrade only worked because it's open Linux. Someone (thank you, Debian) did the hard work, and I could install a new OS and build the software from source. How many of the connected devices in your home will get an upgrade like this before 2038?

The clock keeps ticking…

<figure class="text-center p-4 border-slate-600	border-2">
<pre class="to-be-replaced-by-time-ticker text-2xl">
</pre>
</figure>

*So who wrote this post? Claude, of course (with some light editing from me). By 2038 it won't need me at all: Claude Bot will swap the SD card on its way out to mow the lawn.*
