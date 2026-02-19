# Sub-component: *of-menuitem* 
A graphical menu item that represents for the orderform product menu.

One instance per rt-itemdata entry is created during initialisation of the order form 

---
### Dependancies: 
- None
---
### Attributes:
- Required: *None*

**MutationObserver**|   
- Optional:

|Attribute| | Description|
| :--- | --- | :--- |  
|bgimg|-|The filename of a background image - URL calculated in rt-orderform|

---
### Events:
- **Dispatched:**
    - ***initmenu***  
    Sends component ID when component clicked
- **Listened:** *None*
---
### Style Defaults:  
The following shows the default CSS that is applied to the component and the template indicates the elements that can be modified by adding external style overrides.
#### Default CSS:
```css
div {
    display: flex;
}
#menu-item-container {
    align-items: center;
    background: var(--MENU-ITEM-BACKGROUND, burlywood);
    color: var(--MENU-ITEM-COLOR, black);
    padding: var(--MENU-ITEM-PADDING, 10px);
    border-radius: var(--MENU-ITEM-BORDER-RADIUS, 10px);
}
#menu-item-img {
    display: block;
    width: 100px;
    height: 75px;
    border-radius: 15px;
    background-color: green;
    background-size: 100px;
}
#menu-item-text {
    padding: 5px;
    flex-basis: 200px;
    flex-wrap: wrap;
```
#### Template:  
```html
<div id="menu-item-container">
    <div id="menu-item-img"></div>
    <div id="menu-item-text">
        <slot>Geen beschrijving</slot>
    </div>
</div>
```


