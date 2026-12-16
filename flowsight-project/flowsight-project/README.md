# FlowSight AI • Understanding traffic congestion

**Mahipal Reddy Pidugu** · Personal project · HTML, CSS and JavaScript

Why might the same road have different congestion levels at 08:00 and 12:00? FlowSight lets a visitor change one condition at a time and see how it affects an illustrative score. It also describes how a future system could learn from measured traffic volumes.

Open **index.html** in a browser to read the illustrated project and try the calculator. All styling and logic are included in that file. No account, package installation or network connection is needed for the demo.

## What works today

The calculator converts four choices into a score. Each adjustment is an assumption chosen to demonstrate a pattern. A score of 67 does **not** mean a 67% probability of congestion, 67 vehicles, or a measured delay. The prototype has no sensor feed, training dataset, backend or fitted machine-learning model.

| Input | Meaning | Points |
| --- | --- | --- |
| Starting score | Reference conditions | 22 |
| Hour | Morning or evening peak, including both endpoints | +35 at 07–10 or 16–19, otherwise 0 |
| Day | Weekday or weekend | 0 or −8 |
| Weather | Clear, rain or severe | 0, +10 or +18 |
| Road demand | Normal, busy or quiet | 0, +18 or −12 |

Add the points and keep the total between 5 and 95. Scores below 35 are low, 35–64 are moderate and 65 or higher are high. The limits and categories are design choices.

### Demonstration for a presentation

1. Choose 08:00, weekday, clear weather and normal demand. The result is 22 + 35 = **57**, moderate.
2. Change only the weather to rain. The extra 10 points bring the score to **67**, high.
3. Keep the rain and change the hour to noon. Removing the peak adjustment brings the score to **32**, low.

This shows precisely why the result changes. It also exposes a weakness. The score falls abruptly between 10:00 and 11:00 because the rule has a fixed boundary. Real traffic may change gradually.

## How the webpage works

HTML defines the navigation, explanatory sections, tables, input controls and results. CSS sets the grid, colours and mobile layout. JavaScript opens the mobile menu, handles the back-to-top button and reads the controls when the visitor calculates a score. It updates the result on the page without sending the values to a server.

The separate **flowsight-app** version focuses on the calculator. It adds a breakdown of points, a full-day comparison and files for web app installation.

## How a future forecasting experiment would work

The following is a proposed experiment. The Python files and model folders illustrated on the webpage describe future work.

1. **Define a measurable question.** For one road segment, estimate the number of vehicles in the next hour. Record the location, time zone, sampling frequency, licence and sensor coverage. Vehicle counts require separate interpretation to infer congestion because slow traffic can also reduce throughput.
2. **Prepare observations.** Sort timestamps, investigate duplicates and distinguish missing readings from zero traffic. Check unusual values against documented incidents. Retain the original data for comparison.
3. **Build features.** Use hour, weekday, holidays, the previous completed hour and the same hour one week earlier. Compute rolling averages from past readings only. Use weather forecasts available at prediction time, excluding future observations.
4. **Compare models.** Start with the count from the same hour last week. Compare linear regression with tree-based models to see whether interactions improve performance. Fit preprocessing on training data only.
5. **Evaluate chronologically.** Train on the earliest period, select settings on a later validation period and evaluate once on the final period. Report dates and sample counts. Mean absolute error gives the average miss in vehicles per hour. Root mean squared error gives more weight to large misses. Compare peak, off-peak and weekend errors with the baseline.
6. **Deliver and monitor.** A future service would validate inputs and return the forecast, target hour and model version. Compare forecasts with incoming observations and investigate changes in error over time.

No measured accuracy is available. The current demonstration is for learning and should not guide travel decisions.

## Further reading

The webpage links to Python, pandas and scikit-learn documentation and to dataset catalogues. These are resources for future implementation. No external dataset was used to calculate the demonstration scores.
