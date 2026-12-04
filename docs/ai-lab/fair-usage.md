---
icon: lucide/heart-handshake
---

## System administration
The CLAAUDIA team is responsible for system administration and support. We work closely with the infrastructure team in ITS on maintainance of the system.

The overarching principle in our ressource administration is that we aim to strike a balance between high ressource utilisation, while still leaving the majority of users with the feeling that they can get their work done on the platform.

### Violations
If we find indications of violations of these principles, CLAAUDIA will contact you to learn more about your situation.

In exceptional cases, if we are unable to reach you, or if your jobs significantly disrupt the system (e.g., submitting an excessive number of jobs, monopolizing all cluster resources, or does not utilizing the cluster correctly), we may be forced to terminate the jobs to ensure fair usage for all users.

## Ressource consumption
The overall demand for GPU ressources fluctuates throughout the year, and we understand that demand is also dependent on the schedule of the individual student. We therefore prefer not to set a fixed limit on how many ressources an individual student can consume, as there may be times where they have a legitimate reason for high consumption. Instead we ask our users to be mindful of the overall supply, by making frequent asssesments of the queue.

## GPU and job limits

To ensure fair and efficient use of resources for all users, we have introduced the following global limits:

**1. Maximum 8 jobs per user at any given time**

Each user may have at most 8 jobs running simultaneously.

**2. Maximum 8 GPUs per user at any given time**

Several users have recently occupied a disproportionate share of the cluster. To guarantee equal access for everyone, each user can now run jobs using a total of up to 8 GPUs simultaneously. This ensures shorter queues and a better experience for the entire community.

**3. Maximum 4 GPUs per job**

A single job can now request no more than 4 GPUs, meaning a maximum of `--gres=gpu:4` or `-G 4`. We have introduced this limit because many users are not familiar with proper multi-GPU configuration, which often leads to inefficient GPU usage and longer queue times for others.

We strongly encourage inexperienced users to allocate only 1 GPU, as most workloads do not speed up automatically with more GPUs. For advanced users who do know how to configure multi-GPU training correctly, up to 4 GPUs per job remain available.

These measures help ensure that GPU capacity is shared fairly and used effectively.

Responsible ressource consumption also involves taking care with multi-GPU allocations. We encourage our users to experiment with this, but they should take great care to test their applications in order to verify that they can indeed make use of the ressources allocated to their jobs.

If possible, we recomend making good use of times with low consumption - ie. times outside of office hours; on weekends, during holidays, during the night, etc. The parameter `--begin` can be added to your Slurm command for this purpose.

## CPU intensive jobs
AI-LAB is designed for processing GPU-demanding batch jobs, that can be executed without the need for user interaction.

If your application can not make use of the GPU's - or does not require one, AI-LAB is not the correct platform. Instead we recomend making use of one of our other computing platforms. Have a look around this website, or [contact CLAAUDIA for guidance](https://aau.service-now.com/serviceportal?id=sc_cat_item&sys_id=34e8536083cfc21053711d447daad30a) on more suitable alternatives.

### Development sessions on the front-end node using VS Code

Increasingly we find that users are logging in to the platform with the [Remote SSH-extension](https://code.visualstudio.com/docs/remote/ssh) for VS Code (and forks thereof; Cursor, Antigravity, etc.). This puts immense pressure on the front end node, which results in the node becoming sluggish and unresponsive for all users on the system.  This is certainly a great feature, and one that we do plan on supporting in the future - but as of now, our support for it is very limited. We therefore ask our user's to take great care when using this feature:

* Do keep an eye on your resource consumption: `htop -u $USER`.

* Do not initiate file transfers via VS Code. File transfer processes should be as simple as possible. Follow our guidelines on [File handling]('http://localhost:8000/ai-lab/guides/file-handling/') instead.

* Do take great care run AI coding asistants (vibe-coding sessions) on the front-end node. These have been found to create a substantial destabilizing load on the platform. If you need to use AI agents in your development workflows, you should develop locally on your own machine.
