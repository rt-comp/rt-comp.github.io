# Component: *rt-itemline*
A component that displays the data for one line of a product variety in the product data dialog.

The quantity value is taken from **#cartcontents** when the dialog is opened.  
If the prodid is not found then the value is displayed as 0.  

Any changes made in the dialog are only save if the 'Aanpassen' button is clicked otherwise any change is discarded when the dialog is closed.

If this item has a *count* > 0 then text is displayed in **BOLD**.

---
### Component Dependancies:
- rt-plusminus

---
### Attributes:
- Required: 

|Attribute| | Description|
| :--- | --- | :--- |  
|*prijs*|-|The unit price for the given product type in cents|
- Optional: *None*

---
### Events:
- Dispatched: 

|Name||Description|
| :--- | --- | :--- |
|*updatecountitem*|-|Tell orderform that count has changed|
- Listened:

|Name||Description|
| :--- | --- | :--- |
|*updatecount*|-|Respond to event from plus/minus button being pressed|
---
### File Dependecies:  
- rt_baseclass.js  
- rt.js  
- rt_form.js (optional - required to enable external style overrride)

---
### Style Defaults:  
The following shows the default CSS that is applied to the component and the template indicates the elements that can be modified by adding external style overrides.
#### Default CSS:
```css        
#container {
    display: grid;
    grid-template-columns: 70px 60px auto;
    column-gap: 5px;
    padding: 5px;
}

span {
    align-self: center;
}

span#prijs {
    text-align: right;
}

span#count {
    flex-basis: 100%;
    text-align: center;
    -webkit-user-select: none;
    -ms-user-select: none;
    user-select: none;
}
```

#### Template:  
```html
<div id="container">
    <rt-plusminus>
            <span id="count">0</span>
    </rt-plusminus>
    <span id="prijs"></span>
    <span>
        <slot></slot>
    </span>
</div>
```
---
### Private Functions
---
#### #updateCount(e)
Respond when +/- pressed
|Parameter| |Description|
| :--- | --- | :--- |
|*e*|-|An event|

When the quantity is changed then the following happens
- The cart is checked to see if the current quantity of this item differs
- If there is a difference between current and cart quantities then item is flagged as updated
- The item is re-rendered to reflect new quantity status
- Tell the orderform that the quantity has been changed

---
### Public Functions
---
#### render()
Display text as bold if quantity becomes greater than 0.  
Revert to standard when quantity becomes 0. 

---