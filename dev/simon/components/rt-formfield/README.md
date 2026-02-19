# Component: *rt-formfield*

A component that extends the standard `<input>` element.

It primarily replicates a standard input field but adds a simple method for displaying a mark to show the field is required.  Most of the code adapts the component to act as standard input element

---
### Component Dependencies:  
- None

---
### Attributes:
- Required:

|Attribute| | Description|
| :--- | --- | :--- |  
|*name*|-|The name of the field that is returned by standard form methods|
|*label*|-|The text to display next to the input field|   
- Optional: 

|Attribute| | Description|
| :--- | --- | :--- |  
|*required*|-|If present then a value must provided to pass validity check|
|*type*<br>&nbsp;<br>&nbsp;<br>&nbsp;|-<br>&nbsp;<br>&nbsp;<br>&nbsp;|Specify the type of the data<br>'email' -> email address<br>'tel' &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;-> phone number<br>'post' &nbsp;-> postcode |   

---
### Events:
- **Listened:**
    - ***focus***   
    Ensure the correct element in ShadowDOM gets focus
- **Dispatched:** *None*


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
input {
    border: 1px solid darkgray;
    font-size: medium;
}
label {
    text-transform: capitalize;
}
span {
    color: red;
}
```
#### Template:  
```html
<label><input name="field"></label><span>&nbsp;&nbsp;</span>
```
