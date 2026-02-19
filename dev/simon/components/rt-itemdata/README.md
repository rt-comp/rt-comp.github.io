# Component: *rt-itemdata*

A component that defines how the dialog for product details is formed and slots in some information

### Style Defaults:  
The following shows the default CSS that is applied to the component and the template indicates the elements that can be modified by adding external style overrides.
#### Default CSS:
```css        
div#title {
    font-weight: bold;
    font-size: large;
    text-transform: capitalize;
    padding: 5px;
}
div#desc {
    padding: 5px;
}
div#varieties {
    display: flex;
    flex-direction: column;
}
```

#### Template:  
```html
<div id="title">
    <slot name="title"></slot>
</div>
<div id="desc">
    <slot name="desc"></slot>
</div>
<div id="varieties">
    <slot></slot>
</div>
<div id="footer">
    <slot name="footer"></slot>
</div>
```