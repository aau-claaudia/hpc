---
icon: lucide/paw-print
---


# LUMI

LUMI is a supercomputer located in Kajaani, Finland, and ranks as the 11th most powerful supercomputer in the world according to the [Top 500 list](https://top500.org) (as of December 2026).

The system was inaugrated in 2022, as a joint venture between [EuroHPC](https://www.lumi-supercomputer.eu/eurohpcju/) and the [LUMI consortium](https://www.lumi-supercomputer.eu/lumi-consortium/). Denmark is a member of both and therefore AAU researchers are eligible for resources from both.

!!! warning "LUMI in 2027"

    2027 is a transitional year for LUMI. The current hosting agreement between EuroHPC and the LUMI consortium ends on the 28th of October 2027, but the platform (in it's current form) will continue to be operated by the LUMI consortium beyond this date.

    AAU researchers can therefore continue to obtain resources to the system via [DeiC's national resource pools](/external-hpc/deic-resources/#aaus-local-resource-pool) and [AAU's local resource pool](/external-hpc/deic-resources/#deics-national-resource-pool).

    **2027-01-01 → 2027-04-28**

    * Projects can be created as usual.
    * Users can request resources by using our [LUMI access request form](https://aau.service-now.com/serviceportal?id=sc_cat_item&sys_id=d8a58078c358cb50f0f3041ad001318b).
    * Maximum end date of these projects is 28th of October.
    * We aim to allocate 100 % of the resources available to us in this period.

    **2027-04-29 → 2027-10-28**

    * <u>No new projects</u> can be created during this period.
    * Existing projects will be allowed to continue until their end date.

    **2027-10-29 and onwards**

    * Project creation continues.
    * We will receive a new pool of resources, and we will continue creating projects for the LUMI supercomputer in it's current form.
    * **The next generation:**
        A successor to the current LUMI Supercomputer is currently being built, and will include newer generation hardware (AMD Instinct MI430X GPU’s and 6th Generation AMD EPYC CPU’s. LUMI-AI (as it will be called) is expected to come online in the second half of 2027. Find the [DeiC article](https://www.deic.dk/en/node/831) about this to learn more.



## Apply for resources

??? example "EuroHPC"

    Find our overview of [EuroHPC resource pools](/external-hpc/eurohpc-resources/).

    #### How much can I apply for?

    To get an idea of what is realistic to apply for, visit the page [Supercomputers Access Calls](https://www.eurohpc-ju.europa.eu/supercomputers/supercomputers-access-calls_en). Each call has a suggested range, which can be useful for determining which call is appropriate.


??? example "DeiC's national resource calls"

    Find our overview [DeiC's national resource calls](/external-hpc/deic-resources/).

    #### How much can I apply for?

    DeiC does not provide a range or a suggested number. Previous experience suggests that both projects with modest and very large resource needs can be awarded resources. We have seen projects with resource demands in the thousands to the hundreds of thousands (for both GPU/hours and CPU-core/hours).

    To get an idea of the total amount available in each call, we can visit the page ["Grants"](https://www.deic.dk/en/grants) on DeiC's website, and find the "Call description" for the call in question.


??? example "AAU's local resources"


    In the beginning of each year, AAU is granted a pool of resources to be allocated to researchers throughout the year. This provides quick access to the system.

    * Find the application form for [AAU's local resources](https://aau.service-now.com/serviceportal?id=sc_cat_item&sys_id=d8a58078c358cb50f0f3041ad001318b).

    #### How much can I apply for?

    We aim to award 100 % of the resources at a steady pace throughout the year, ie. 1/12th of the total annual each month.

    * **GPU**: 60.000 annually **→** 5.000 monthly
    * **CPU**: 1.300.000 annually **→** 110.00 monthly
    * **Storage:** ~550.000 annually **→** 45.000 monthly

    The demand for resources fluctuates, which means that sometimes our budget is more constrained, while at other times it's more flexibile. The numbers above are thus only indicative.


!!! warning "LUMI's resource cutter"

    In order to ensure consistency in the availability of resources, LUMI has imposed a *resource cutting* mechanism that affects projects that run for more than 6 months (ie. projects with a shorter lifespan are not affected). If 40 % of the allocated resources have not been consumed within 6 months, an amount up to 40 % is cut from the total allocation. To clarify:

    * If the project has consumed 39 % of the total allocation after 6 months, 1 % is cut.
    
    * If the project has consumed 45 % of the total allocation after 6 months, nothing is cut.

    * If the project's lifespan is 6 months or shorter, nothing is cut.

    Reference: ["LUMI - Resource cut-off policy"](https://lumi-supercomputer.eu/wp-content/uploads/2026/03/LUMI-Resource_cut-off_policy_2026.pdf)


## Hardware

#### Compute nodes
LUMI consists of multiple compute partitions. Two of the main ones are:

| Partition | Number of nodes | Purpose | Node configuration |
| ---       |       ---       |   ---   |   ---         |
| LUMI-C | 2978 | Scaleable, CPU demanding operations | 2 x 64 cores **AMD EPYC** in different RAM configurations (256, 512 and 1024 GB). Find [the detailed specifications](https://docs.lumi-supercomputer.eu/hardware/lumic/).| 
| LUMI-G | 2048 | Scaleable, GPU demanding operations | 4 x **AMD MI250x** GPU's, 128 GB VRAM. Find [the detailed specifications](https://docs.lumi-supercomputer.eu/hardware/lumig/).|

The table above is intended for the purpose of providing a rough overview of the hardware. 
A more complete overview can be found in [the official LUMI documentation](https://docs.lumi-supercomputer.eu/hardware/)

#### Network
All compute nodes are equipped with an high-speed interconnect which ensures high transfer speeds between compute nodes and storage partitions.

  - [Bandwidth measurements between storage and compute nodes](https://docs.lumi-supercomputer.eu/hardware/network/#inter-and-intra-partition-bandwidth)

#### Storage

LUMI also several different storage partitions serving different purposes. Users should note that these have different storage quotas, and different billing rates, ie. the allocated storage units `TB/hrs` are spent at different rates, depending on the storage partition is being used.

- [Recommendations on using the storage partitions](https://docs.lumi-supercomputer.eu/storage/)

## Software

LUMI utilises two main software components:

- [Slurm queueing system](https://docs.lumi-supercomputer.eu/runjobs/scheduled-jobs/slurm-quickstart/) for distributing ressources.
- [Singularity container framework](https://docs.lumi-supercomputer.eu/software/containers/singularity/) for containerising software.

Users familiar with [AI Cloud](/ai-cloud) or [AI-LAB](/ai-lab) will find that operating the system a familiar experience.

## Using the system

!!! info "User support"

    User support for the system is provided by [CLAAUDIA](https://aau.service-now.com/serviceportal?id=sc_cat_item&sys_id=a05e2fb4c3434610f0f3041ad001310e) and the [LUMI User Support Team (LUST)](https://www.lumi-supercomputer.eu/user-support/).

    With a EuroHPC grant it is possible to apply for in-depth, HPC-expert assistance from [the Epicure project](/external-hpc/eurohpc-resources/#epicure).
### Before logging in

Assuming that you have decided to make use of AAU's local resource pool, follow the instructions in the letter of approval, sent out following your [resource application](/external-hpc/access). This involves completing AAU's identity verification procedure (follow instructions in the aforementioned letter of approval), and [uploading an SSH key](https://docs.lumi-supercomputer.eu/firststeps/SSH-keys/#register-your-public-key) to the system.

### Log in to the system

Log in according to [official instructions](https://docs.lumi-supercomputer.eu/firststeps/loggingin/). Please know that after uploading your SSH-key, you may need to wait ~20 minutes for the server to synchronise.

### Looking around

Optionally `git clone` our [LUMI-starter-pack](https://github.com/aau-claaudia/lumi-starter-pack):
```
git clone https://github.com/aau-claaudia/lumi-starter-pack.git
```

LUMI's operating system CrayOS is a variant of Linux, and the system can thus be navigated using [regular GNU/Linux commands](https://linuxjourney.com/lesson/the-shell).

LUMI uses [Modules](https://modules.readthedocs.io/en/stable/module.html#description) to manage software environments. Loading modules essentially just alters the `$PATH` variable, allowing you to access additional software and/or versions. Learn about using modules [here](https://docs.lumi-supercomputer.eu/runjobs/lumi_env/Lmod_modules/).

Each time the user logs in to the system, the [`lumi-tools`](https://lumi-supercomputer.github.io/LUMI-EasyBuild-docs/l/lumi-tools/)-module is automatically loaded, giving you access to commands like `lumi-workspaces`, `lumi-allocations`, `lumi-check-quota`, which will allow you to inspect your project and it's resource consumption.

### Transfer your files

Transfer your files according to the [official instructions](https://docs.lumi-supercomputer.eu/firststeps/movingdata/). We recommend [Rsync](https://linuxjourney.com/lesson/rsync) for it's ability to continue a transfer if gets interrupted.

!!! warning "Storage units are spent continously"
    
    Please be mindful of the fact that storage units are spent continuously. There's no need to constantly move files around, but we ask you to be mindful of your storage quota, and to get in touch with us if you are nearing the limits of your quota. We will likely be able to help you find more resources.

### Prepare software environment

We recommend creating Singularity images using the tool [Cotainr](https://docs.lumi-supercomputer.eu/software/containers/singularity/#building-containers-using-the-cotainr-tool), which has been designed with LUMI in mind, eg. it has the flag `--system=lumi-g` to help you collect the correct modules.

You can also find pre-built container images in: `/appl/local/containers/sif-images`

### Run your first job

It is generally recommended to launch your jobs with batch-scripts. We provide the following example, which you can use as a basis for your own batch scripts.

    #!/bin/bash
    
    #SBATCH --job-name=torch_bm
    #SBATCH --account=project_415001489
    #SBATCH --partition=small-g
    #SBATCH --gpus=1
    #SBATCH --cpus-per-task=15
    #SBATCH --time=01:00:00
    #SBATCH --output=out.%x_%j
    #SBATCH --error=err.%x_%j
    
    # Directories
    PROJECT="/project/$SLURM_JOB_ACCOUNT"
    SCRATCH="/scratch/$SLURM_JOB_ACCOUNT"
    FLASH="/flash/$SLURM_JOB_ACCOUNT"
    mkdir -p $PROJECT $SCRATCH $FLASH

    # Container image (here we are targetting one that comes preinstalled on the system)
    lumi_images="/appl/local/containers/sif-images"
    lumi_pytorch_base="$lumi_images/lumi-pytorch-rocm-6.2.3-python-3.12-pytorch-v2.5.1.sif"
    
    CONTAINER="$lumi_pytorch_base"
    
    # Script
    SCRIPT="$PROJECT_DIR/torch_bm.py"
   
    # The command to execute on the node(s)
    srun --chdir="$PROJECT_DIR" singularity exec --bind="$PROJECT_DIR,$SCRATCH_DIR,$FLASH_DIR" $CONTAINER bash -c "\$WITH_CONDA; python3 $SCRIPT"

Consider making the following adjustments:

* Decide on a good naming convention for your runs. Pass this to `--job-name`.
* Find your project account number using the command `lumi-workspaces`. Pass this to the `--account` parameter.
* Run the job on an appropriate compute partition:
    * View the partitions with the command: `sinfo -o "%25P %5D %l"`
    * Read about [the compute hardware](https://docs.lumi-supercomputer.eu/hardware/lumig/) in the official documentation.
* Replace the paths to your `CONTAINER` and `SCRIPT`.

Finally run this batch-script with `sbatch torch_bm.sh` (or whatever you called the file).

### Monitor the job

Confirm that it is running with: 
```
squeue --me
```
If you are running a GPU-demanding job; find the `jobid` from the `squeue` command and run the following to monitor the GPU-activity:
```
srun --jobid=7100665 rocmi-smi
```
