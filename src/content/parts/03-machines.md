## How fog machines and hazers work

**The short version:** A fog machine pumps a water-and-glycol fluid onto a hot metal block, where it flashes into a dense white cloud, and pauses whenever the block cools too far to keep up. A hazer makes a much finer mist that hangs far longer. Some heat their fluid, some push oil or water-based fluid through a nozzle with compressed air or CO2, a few use ultrasonic vibration, and a fan spreads the result through the room. Almost every modern machine takes DMX, the same data signal that runs the lights, so a lighting desk can cue it. The makers' maintenance advice comes down to keeping the hot block clear, using only the fluid the machine was built for and never letting it run dry.

### How does a fog machine actually make fog?

A fog machine boils fluid on a heated metal block called the heat exchanger. Rosco describes it as metal with a heating element inside, held at temperature by a thermostat; the fluid vaporizes on contact, which the trade calls "flashing."[^mac-roscohow] The usual metal is aluminum, which "heats quickly" but also "gives up its heat easily."[^mac-roscohow] Around the block sit a tank, a pump and a nozzle, and the fog leaves that nozzle fast and hot.[^mac-thomannprinciple]

The fluid is mostly water. Rosco's own is a blend of low-molecular-weight glycols and deionized water, with components on the US Food and Drug Administration's GRAS list.[^mac-roscofaq] More glycol or glycerin makes a thicker cloud, some glycols make a fog that clears faster, and the deionized water keeps minerals from clogging the block.[^mac-roscohow] The [fluids page](/fluids/) goes through what is in them brand by brand.

Each formula needs its own temperature. Too cool and the fog comes out "wet," leaves residue and can "spit hot fluid"; too hot and the fluid can burn or break down into harmful byproducts.[^mac-roscohow] Ontario's live performance safety guideline makes the regulator's version of the point: the thermostat is not to be bypassed or modified, because a machine with faulty temperature controls may allow combustion.[^mac-ontario]

### Why does a fog machine stop and wait to reheat?

Cold fluid pulls heat out of the block faster than the heater can put it back. The pump starts only once the heat exchanger reaches "its peak operating temperature," and pumping too fast makes the block "cool down too rapidly."[^mac-roscohow] Safety circuits hold the pump off below operating temperature, and a light on the remote usually shows when the machine is ready.[^mac-thomannprinciple]

Some machines stop the pump and wait; others slow it as the block cools so the output never quite quits.[^mac-roscohow] Professional machines mostly use piston pumps, chosen for efficiency, long life and volume.[^mac-roscohow]

Warm-up runs from nothing to eight minutes:

| Machine | Type | Warm-up, as stated |
|---|---|---|
| Look Solutions Unique 2 | Hazer | approx. 60 seconds[^mac-unique2man] |
| Chauvet DJ Hurricane 1300 | Fogger | 5 minutes[^mac-hurricane] |
| Look Solutions Viper NT | Fogger | about 7 minutes (retailer listing)[^mac-viper] |
| MDG ATMOSPHERE APS and ATMe | Hazer | 8 minutes maximum[^mac-mdgaps][^mac-mdgatme] |
| Antari HZ-500 | Hazer (compressor) | none; an air compressor replaces the heater[^mac-hz500] |

### What does "duty cycle" mean on a fog machine or hazer?

Duty cycle is the share of time a machine can keep producing at a given setting. MDG lists a 100 percent duty cycle, continuous or momentary, for its ATMOSPHERE APS, ATMe and ICE FOG Q.[^mac-mdgaps][^mac-mdgatme][^mac-icefogq] Rosco puts it in output terms: its Vapour Plus runs about 60 seconds flat out and continuously at around 45 percent.[^mac-roscohow] Le Maitre's G300 lists 1.5 cc of fluid a second continuous and 8 cc a second in bursts, with a 5-liter bottle lasting about 55 minutes.[^mac-g300]

Older designs ask for breaks. The manual for the Reel EFX DF-50 diffusion hazer suggests 10 minutes on and 15 to 20 off, says not to run it continuously, and fits a thermal sensor that shuts it down if the surrounding air gets too hot.[^mac-df50man]

### How is fog machine output measured?

Nobody measures it the same way. Rosco says there is no industry-standard output rating, so it rates its machines by throughput, meaning how much fluid they burn.[^mac-roscofaq] Other makers publish air-volume figures in units that cannot be lined up against each other:

| Machine | Figure as published |
|---|---|
| Chauvet DJ Hurricane 1300 | 20,000 cfm; 125 ml of fluid per minute[^mac-hurricane] |
| Le Maitre G300 | 51,000 cubic meters per hour[^mac-g300] |
| Antari HZ-500 | 3,000 cubic feet per minute[^mac-hz500] |
| Le Maitre Neutron XS | fan output up to 50 cubic meters per hour; 25 cc of fluid per hour[^mac-neutronds] |
| Look Solutions Unique 2 | fan 6,000+ liters per minute; up to 50 hours on fluid[^mac-unique2man] |
| MDG ATMOSPHERE APS | 55 ml of fluid per hour at 20 psi; 46 hours from a 2.5-liter tank[^mac-mdgaps] |

### How is a hazer different from a fog machine?

A hazer makes a thinner, finer atmosphere that lasts longer and shows light beams without hiding the stage. MDG gives a particle size of 0.5 to 0.7 micron for its ATMOSPHERE APS and ATMe, which run on MDG Neutral, a refined, filtered white mineral-oil fluid pushed by CO2.[^mac-mdgaps][^mac-mdgatme] MDG calls the APS the industry standard "for more than two decades" and dates its first Atmosphere to 1994.[^mac-mdgaps][^mac-mdgmuseum] What haze does to a beam is in [the basics chapter](/basics/); the beams themselves are at https://beam.cold.fyi/.

Hazers come in a few families:

| Family | How it works | Example |
|---|---|---|
| Heated water-based | A vaporizer heats a concentrated fluid; a separately controlled fan carries it out | Look Solutions Unique 2: pump and fan "fully and separately controllable," UNIQUE-fluid only[^mac-unique2man] |
| Heated "sugar-based" | Microprocessor-controlled, cleans itself on start-up | Le Maitre Neutron XS, S.T.A.R. (Sequentially Tracked Automatic Re-Issue) technology, sugar-based fluid[^mac-neutronds] |
| Oil, gas-driven | Mineral-oil fluid pushed by CO2; the heating module purges itself | MDG ATMOSPHERE APS and ATMe[^mac-mdgaps][^mac-mdgatme] |
| Compressor | An air compressor instead of a heater, so no warm-up | Antari HZ-500 and HZ-1000[^mac-hz500][^mac-hz1000] |
| Diffusion, or "cracked oil" | Breaks mineral oil into a fine mist with air: drawn in at the back, out the front with oil particles from a triple-filtration process | Reel EFX DF-50, food-grade mineral oil, droplets about 1 micron or smaller[^mac-df50man][^mac-df50pana] |
| Compressed-air glycol | Glycol fluid and compressed air, no heat, in place of mineral oil | Rosco Hazemaker[^mac-roscofaq] |

The DF-50's manual calls its haze odorless and barely visible, lasting three hours or more in a closed room.[^mac-df50man] Le Maitre pitched its Radiance in 2005 as the step after the Neutron XS. The fluid dropped glycol for glycerol, the machine won LDI 2005 Product of the Year for scenic and special effects, and it started shipping on August 15, 2005. Carnival Cruise Lines bought 80 for its fleet.[^mac-radiance]

### What is a "fazer"?

A product-line name, not a category. Antari files its Z-350 FAZER under "FAZE MACHINE" but describes a fog machine: about 4.5 minutes to warm up, a 1.3-liter tank, 3 ml of fluid a minute at full output, two DMX channels, and a choice of Antari's dense "FLG" fluids or its "extremely thin and fast dissipating" FLH.[^mac-z350] Its compressor hazers are another animal. The HZ-1000 promises "Instant Operation without Waiting Time," single or dual compressor modes and 2.2 ml of fluid a minute flat out.[^mac-hz1000]

### How do fans spread fog and haze around a room?

On most hazers the fan is its own control, separate from the output. The Unique 2 runs pump and fan each from 1 to 99 percent in 99 steps, and its manual says the thickest haze comes from pump at 99 percent and fan at 1 percent.[^mac-unique2man] The Antari HZ-1000 has a built-in high-velocity fan with an adjustable diverter.[^mac-hz1000] The Radiance put DMX control of output and its internal fan on board, and a touring version came with Le Maitre's Versa Fan in the road case.[^mac-radiance]

Ducting is a separate argument. Rosco's fog machines take 4-inch hose (6-inch on the Model 4500) through an optional adaptor, and Rosco warns against smaller hose or hose fixed straight to the machine face.[^mac-roscofaq] Look Solutions tells Unique owners not to put ducting on the nozzle at all.[^mac-unique2man] At stadium scale the fan becomes the effect: the effects company ffp has described 16 Look Solutions Orka foggers set behind a wind machine for Rammstein, making "a gigantic stream of fog."[^mac-ffp]

### How do you control a fog machine or hazer from a lighting desk?

With DMX512, the data protocol that runs the lights. It was conceived at the 1986 USITT conference in Oakland, California,[^macx-usitt40] and its 1990 version became the American National Standard ANSI E1.11-2004, "USITT DMX512-A," approved on November 8, 2004.[^macx-e111][^macx-e111ld] RDM (Remote Device Management, ANSI E1.20), approved on March 31, 2006, makes the link two-way, so a desk can find devices and set their addresses without anyone climbing a ladder.[^macx-e120][^macx-rdmnews] Fog gear needs only a handful of channels:

- Look Solutions Unique 2: two channels, pump then fan; DMX overrides 0-10 V and stand-alone modes.[^mac-unique2man]
- MDG ATMe: three DMX512 channels, haze output from 0 to 100 percent, RDM compliant, five-pin XLR.[^mac-mdgatme]
- Antari HZ-1000: two channels.[^mac-hz1000]
- MAGIC FX PSYCO2JET: one safety address plus three or four operational addresses, and 10 preset patterns.[^mac-psyco2]

Rosco's machines cover the whole spread: on/off, a volume control that sets pump speed, timers, DMX and optional 0-10 V.[^mac-roscohow] MDG still ships a detachable wired remote on an 8-meter cable alongside the DMX option.[^mac-mdgaps]

[[MODULE:gear]]

### How do makers say to clean and maintain a fog machine?

The enemy is a clogged heat exchanger, and the fix is in the manual. Rosco says falling output usually means the block is starting to clog, and its FAQ describes clearing it with compressed air; for the Model 1600 it sets the pressure at 35 psi or less, with the power off and the exchanger empty of fluid.[^mac-roscofaq] After each use Rosco has owners remove the siphon hose, run the machine until no haze comes out, and wipe it down once cool with soap and water, not solvents.[^mac-roscofaq]

Hazer makers build some of this in. MDG's Automatic Purging System clears the heating module after the first heating cycle and after each emission,[^mac-mdgatme] the Neutron XS cleans itself on start-up,[^mac-neutronds] and the Antari HZ-500's net and filter need only a rinse in plain water.[^mac-hz500] Look Solutions goes the other way: the Unique's vaporizer needs no cleaning, and cleaners sold for the job can damage it. Owners clean the fan's dust filter, check the fluid filter and never run the pump dry.[^mac-unique2man]

Then come the warnings. The Unique manual says "Fog may activate smoke detectors," wants at least 10 feet from the nozzle and 2 feet from anything flammable, and forbids running the machine from a dimmer.[^mac-unique2man] Ontario's guideline calls for a rigorous maintenance and cleaning schedule, an electrical approval label and no alterations.[^mac-ontario] Detectors get [their own chapter](/alarms/), and the people breathing the haze get [the health chapter](/health/). For any specific machine, start with the maker's manual and safety data sheet.
