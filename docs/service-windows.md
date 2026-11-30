<!-- !!! warning "Next Service window: 13th and 15th of May 2025" -->

Four times a year, all of our platforms are subject to *service windows* where changes and security upgrades are implemented.
During these, we reserve the scheduled period for maintainance of the systems.

From the service window on **1 December 2026**, all service windows on **AI Cloud** and **Strato** last **two days**. The schedule below lists the full period for those windows.

It should be expected that the platforms are offline from 00:01 on the first day of the service window until 23:59 on the last day. They may come online by the end of the window, as the work is finished.

## Schedule

A service window will take place on the following dates:


**AI Cloud and Strato**

| 2025  | 2026  | 2027 | 2028  |
| ---   | ---   | ---  | ---   |
| 11/02 | 10/02 | 09/02–10/02 | 08/02–09/02 |
| 13/05 | 28/04 | 11/05–12/05 | 09/05–10/05 |
| 16/09 | 15/09 | 14/09–15/09 | 12/09–13/09 |
| 02/12 | 01/12–02/12 | 30/11–01/12 | 28/11–29/11 |

**AI-LAB**

| 2025  | 2026  | 2027  | 2028  |
| ---   | ---   | ---   | ---   |
| 13/02 | 12/02 | 11/02 | 10/02 |
| 15/05 | 30/04 | 13/05 | 11/05 |
| 18/09 | 17/09 | 16/09 | 14/09 |
| 04/12 | 03/12 | 02/12 | 30/11 |

**TAAURUS**

| 2025  | 2026  | 2027  | 2028  |
| ---   | ---   | ---   | ---   |
| 18/02 | 17/02 | 16/02 | 15/02 |
| 20/05 | 05/05 | 18/05 | 16/05 |
| 23/09 | 22/09 | 21/09 | 19/09 |
| 09/12 | 08/12 | 07/12 | 05/12 |


!!! info "Sign up for notifications on serviceinfo.dk"
    Click this link to go to serviceinfo.dk. Then select *Aalborg University*,
    and under the tab *Subscribe* (or *Abonnér*), select *CLAAUDIA*.
    Select *email*, *SMS* or *calendar*, according to your preferences:

     [:octicons-arrow-right-24: Go to ServiceInfo.dk](https://serviceinfo.dk/)

### Platform specific information

## Strato virtual machines

**Be sure to save your work** no later than the end of the day before the service window begins, as all virtual machines will be automatically shut down during the service window and any unsaved data will be lost.

From 1 December 2026 the Strato service window lasts two days. Virtual machines stay shut down for the full period.

Usage Management Process 

**1. Servers will NOT restart automatically after service windows**
    - All servers in the *AAU availability zone* will be shut down during service windows and will not restart automatically, unless they have been registered for automatic restart before the service window. 
    - You can easily restart your servers manually after the service window.

**2. Automatic server resizing after 48 hours of inactivity**
    - Servers that remain shut down for more than 48 hours will be automatically resized to the smallest CPU configuration.
    - You will receive a notification when your instance has been resized.

**3. Automatic server deletion after 30 days of inactivity**
    - Servers that remain shut down for 30 days will be permanently deleted, but their volumes will be preserved.
    - You will be notified in advance about any affected instances.

**4. Unused volume cleanup**
    - Volumes not attached to any server for 30 days will be deleted.
    - A notification will be sent before deletion.

**All virtual machines should be removed when not in use.** 
Basic rule: keep your volumes, delete your unused VMs, and only run a VM with the size you really need right now.
Please consult the page ['Delete and restart an instance from the volume'](strato/best-practice-guides/delete-and-restart-an-instance-from-the-volume/)
for instructions on how to do this.

**Apply for automatic restart of your Strato server**

[Automatic server restart application](https://forms.office.com/e/0geuYrC1dZ){ .md-button .md-button--primary target=_blank }

> **Note:** The deadline for requesting inclusion in the automatic restart is 12:00 on the Thursday before each service window.

You could request automatic restarts for your server if **all** of the following conditions were met:

- The server is part of a **Strato Project**
- You can provide a **valid motivation** for needing automatic restart
- The server is in one of these availability zones:
    - AAU
    - AAU-T4
    - AAU-A10
    - AAU-A40


Servers running in personal project spaces (such as default quota projects, e.g. `GK83DJ@aau.dk`) **cannot be included**.  
If you want to move your project, you can find instructions on [how to apply for a Strato Project](https://hpc.aau.dk/strato/how-to-access/)

The application form for inclusion in the automatic restart list closed on on the Thursday prior to each service window.
[Strato service window: Automatic server restart inclusion form](https://forms.office.com/e/0geuYrC1dZ)

Link to Strato's
web-interface: [strato-new.claaudia.aau.dk](https://strato-new.claaudia.aau.dk/)


## AI Cloud
In the days leading up to the service window, a reservation will be put in place for the entire cluster. From 1 December 2026 the cluster is unavailable for both days of the service window, and may come back online by the end of the second day.

### Submitting jobs leading up to the service window

In the days leading up to a service window it is important to use the `--time` flag when launching jobs. If you do not include this flag in your launch command, Slurm will assume you are asking for the default of 6 days. Your job will then be placed in the queue, and will start when it can meet all of the job conditions. If there are less then 6 days until the service window, this condition can not be met until the service window is completed.

It's still possible to launch jobs in the days leading up to the service windows, by using the `--time`-parameter. Find the value by specifying the time you wish to run for, or use the variable `$UNTIL_SERIVCE` which automatically asks for the remaining time, eg.: `srun --time=$UNTIL_SERVICE hostname`.
    
Additionally you can read about our recommendations for using [checkpointing](ai-lab/additional-guides/requeuing-and-checkpointing/) to work with time limits.

## AI-LAB

In the days leading up to the service window, a time limit will be imposed, which will prevent you from launching jobs with end dates that surpass the date of the service window. 

In this period, you will only be able to launch new jobs, if you add the `--time` parameter to your Slurm command. If the time parameter is not included, Slurm assumes you ask for the default maximum time for the partition. You will thus have to calculate how much time you have before the service window, and then submit a job with this parameter added. 

To submit a job that runs for 12 hours, you should add: `--time=12:00:00`. Not setting the `--time` parameter will place your job in the queue, where it will wait until the service window has been completed.

**IMPORTANT:** You can still run jobs in the days leading up to the service window

If you have any questions, please open a case with us on [serviceportal.aau.dk](https://serviceportal.aau.dk/serviceportal?id=sc_cat_item&sys_id=a05e2fb4c3434610f0f3041ad001310e)



