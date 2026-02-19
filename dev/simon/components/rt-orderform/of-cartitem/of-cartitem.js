// ================================================================
// === of-cartitem
const [compName, basePath] = rtlib.parseCompURL(import.meta.url);

customElements.define(
    compName.slice(compName.lastIndexOf('/') + 1),
    class extends rtBC.RTBaseClass {
        #_sR
        #_counter

        //+++ Lifecycle Events
        //--- Contructor
        constructor() {
            // Attach contents of template previously placed in document.head
            super()
            this.#_sR = this.attachShadow({ mode: "open" });
            this.#_sR.append(this.$getTemplate());

            this.#_counter = this.#_sR.querySelector('rt-plusminus');

            //### Event Listeners
            // Remove this item when 'delete' button pressed
            const delFunc = {
                handleEvent: this.#deleteMe,
                lineNode: this

            };
            this.#_sR.querySelector('#delete').addEventListener('click', delFunc);
            // Respond to +/- button press
            this.addEventListener('updatecount', this.#update);
        }

        //--- connectedCallback
        connectedCallback() {
            // Look for and pull in external style definition
            if (typeof rtForm !== 'undefined') rtForm.getStyle(this, rtForm.findNode(this));

            // Initialise count from #_cartContents and render
            setTimeout(() => {
                this.count = this.parentNode.cartContents.get(this.$attr('prodid'));
                this.#render();
            }, 0);
        }
        //+++ End OF Lifecycle Events

        //--- #deleteMe
        // Respond to click on delete icon
        #deleteMe() {
            // Set count to zero
            this.lineNode.count = 0;
            // Process the new count value
            this.lineNode.#update();
        }

        //--- #render
        // Initialise
        #render() {
            // Convert unit price to integer
            const unit = parseInt(this.$attr('unit'));

            this.#_sR.querySelector('#unit').innerHTML = `${(this.$euro(unit / 100))}`;
            this.#_sR.querySelector('#total').innerHTML = `${(this.$euro((this.count * unit) / 100))}`;
            this.#_sR.querySelector('img').src = `${basePath}/components/${compName}/imgs/trashcan.jpeg`;
        }

        //--- #update
        #update(e) {
            // When called from an event then stop bubbling
            if (e instanceof Event) e.stopImmediatePropagation();
            // Dispatch event to update #_cartContents
            this.$dispatch({
                name: 'cartmod',
                detail: {
                    prodID: this.$attr('prodid'),
                    count: this.count
                }
            });
            // If current count is zero then remove this instance else re-render
            if (this.count === 0) this.remove();
            else this.#render();
        }

        //+++ Getters/Setters
        // Current value of 'count' attribute in plusminus component
        get count() { return parseInt(this.#_counter.$attr('count')) }
        // Modify 'count' attribute of plus-minus component
        set count(c) { this.#_counter.$attr('count', String(c)) }

    });