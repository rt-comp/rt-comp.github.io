# Order Form Component
This is the top-level web component for an order form.

The goal was to design a dynamic form that could be populated by adding data via an HTML/XML file.  The URL for this file must be provided by calling code using the ***loadMenu()*** public function of the component.

When a new order is submitted through the form then a ***neworder*** event is generated that contains the order details.  The calling code is expected to listen for this event and provide all necessary processing to handle the information.

---

## Attributes:
- Required: *None*
- Optional: *None*

---

## Component Dependancies: 
- rt-lineitem
- of-menuitem

    Other dependencies are determined (from the provided menu file) and loaded when the menu file is parsed. 
---
## Events:
- **Dispatched**:
    - ***formready***  
        Let the calling code know that the *rt-orderform* element is connected and ready to load menu data
    - ***neworder***  
        Sends the contents of *#cart-contents*, an array of objects, for processing outside the form

- **Listeners**: 
    - ***initmenu***  
    Display the *#product-details* dialog and slot the *rt-itemdata* element corresponding to the value of details.id property of the Event object.
    - ***updatecount***  
    Toggle "Update" button display for *#product-details* dialog.  Button is displayed only when values differ from the values in the *#_cartContents*
    - ***cartmod***  
    Apply updates to *#_cartContents* and rebuild the cart when changes are made within an *rt-lineitem* component (displayed in the cart).

---
### [Public Methods](publicfuncs.md)
#### accepted()

When called, this function cleans the up the order form.

- The ***lastOrder*** *localStorage* item is overwritten with the contents of the ***currentOrder*** *localStorage* item.
- The ***currentOrder*** *localStorage* item is cleared.
- If 'Save Details' has been selected then the form fields are saved to the ***user-details*** *localStorage* item.  If not then the item is removed
- Finally, the user details form is reset and hidden
#### async loadMenu(url)

|Paramter| | Description|
| :--- | --- | :--- |  
|*url*|-|URL of the menu file|

Triggers the loading of the provided menu file.

- Reports if a URL has been provided or if the URL is invalid
- If file is valid, it is fetched and added to the order form's LightDOM
- Parses the menu file to determine what other 'rt-' components are required and triggers their loading
- Finally calls ***#orderInititalise()*** to build the menu

---
### [Private Methods](privfuncs.md)
---

