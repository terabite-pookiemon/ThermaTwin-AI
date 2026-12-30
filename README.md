# ThermaTwin AI

Aayan Rai and Saurabh Raj · IIT (ISM) Dhanbad · Yuva Yodha 2026 / Challenge 04

Open index.html in a current browser. Keep ThermaTwin_architecture.png alongside it. No installation, network, login or server required. Changes reset on reload.

## Publish on GitHub

1. Create a public repository named thermatwin-ai in your own account.
2. Extract the ZIP. Upload all the files directly to the repository root and commit. The root should contain index.html.
3. For a live demo configure GitHub Pages to deploy from the main branch, root folder. Check the published link in a private window.
4. Submit the repository URL separately from the live URL. Keep the demo video outside this repository. Review the narration, record your own voice and upload the finished video as Unlisted.

## Demonstration

The replay opens mid-shift. Drag Time to 06:05, switch language, then play. Set the follow rate to zero to compare the overlapping curves. Reset before switching to a different example. The fuel page uses the full live scenario even if playback is paused. The study has independent controls. Change a slider and release to recompute. The lining history is a separate synthetic example.

## Scope and assumptions

Simulation only. Never apply the illustrative damper messages to equipment. There is no combustion safety logic, CO measurement, physical calibration, PLC, AI training, WhatsApp delivery or cloud service. System design shows a proposed deployment. The displayed target and temperature limit are assumptions.

The supplied model uses a Siegert-type stack loss, radiation and convection at the shell, a fixed allowance for other losses and an oxygen penalty. SEC scales inversely with efficiency at a fixed useful load. Every 120 minutes part of the simulated adjustment decays. One notch is a model parameter. Batch records average 120 one-minute SEC values for 2.5 t at constant throughput. Direct fuel and purchased electricity are separate. The comparison excludes conversion investment, supply-chain and biogenic CO₂. These records are illustrative, unsuitable for audited reporting.

The replay uses seed 7. The study reproduces the provided order statistics (sorted zero-based indices 20, 100 and 180). Annual estimates apply the rounded study median to 650 kWh/t and 3,000 t/year. The fixed ₹4.8 lakh business case is independent of the model projection at ₹50/L.

## Development

Edit template.html and twin.js, then run python3 build.py in this directory. Commit the rebuilt index.html. Run node experiments.js to reproduce results.json and node test.js to check the reference cases. No third-party runtime packages.
