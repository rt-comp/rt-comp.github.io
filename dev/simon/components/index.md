[< Back](README.md)
# index.js

This file is present in the component directory and is used to initiating the loading of this module.

The first thing to do is define any component dependencies and/or additional modules to request.  An example could be...

```js
// Define options for <rt-appeltaart>
const options = {
  // Required components this component depends on
  dependancies: [
    'rt-orderform',
    'rt-datepicker'
  ],
  // Modules desired in addition to library module and base class definition
  additionalModules: [
    {
      label: 'rtForm',
      file: 'rt_form.mjs'
    }
  ]
}
```

The actual initialisation of the component is accomplished using the `init()` functions in the ***rtlib*** module.  This means that the module has to exist, and must be loaded if not, before initialisation can continue

```js
// Start the initialisation
try {
  // Load base module if not already loaded
  if (typeof rtlib === 'undefined') window.rtlib = await import(`${import.meta.url.split('/').slice(0, -3).join('/')}/modules/rt.mjs`);
  // Initialise component
  rtlib.init(import.meta.url, options);
} catch (e) {
  console.error(e);
  throw e
}
```

All properties of `options` and `options` itself are optional so, if it can be reasonably assumed that the ***rtlib*** module has already been loaded, the main code could be as simple as
```js
rtlib.loadComponent(import.meta.url);
``` 