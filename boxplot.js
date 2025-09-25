looker.plugins.visualizations.add({
  id: "boxplot",
  label: "Boxplot",
  options: {},
  create: function(element, config) {
    element.innerHTML = "";
    this._container = element.appendChild(document.createElement("div"));
  },
  updateAsync: function(data, element, config, queryResponse, details, done) {
    const values = data.map(d => {
      const dimName = queryResponse.fields.dimensions[0].name;
      const measureName = queryResponse.fields.measures[0].name;
      return {
        category: d[dimName].value,
        value: d[measureName].value
      };
    });

    const vlSpec = {
      "$schema": "https://vega.github.io/schema/vega-lite/v5.json",
      "description": "Boxplot",
      "data": { "values": values },
      "mark": { "type": "boxplot", "extent": "min-max" },
      "encoding": {
        "x": { "field": "category", "type": "nominal" },
        "y": { "field": "value", "type": "quantitative" }
      }
    };

    vegaEmbed(this._container, vlSpec).then(_ => {
      done();
    }).catch(err => {
      this.addError({title: "Vega embed error", message: err.toString()});
    });
  }
});

