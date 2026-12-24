# Food Ordering

Lets customers of a single restaurant order food online, then collect and pay for it at the restaurant.

## Language

**Menu Item**:
A dish or drink the restaurant offers for sale at a single price, listed under one **Category**. It is either available or unavailable; stock is not counted.
_Avoid_: Product, food, dish

**Category**:
A named group of **Menu Items**, such as "Drinks", shown in an order the restaurant chooses.
_Avoid_: Type, group, tag

**Order**:
A request by one **Customer** for one or more **Menu Items**, collected at **Pickup**.
_Avoid_: Purchase, transaction, cart

**Order Item**:
One line of an **Order**: a **Menu Item**, its quantity, and an optional **Item Note**. It keeps the name and price the **Menu Item** had when the **Order** was placed.
_Avoid_: Order line, order detail

**Item Note**:
A free-text preparation request on an **Order Item**, such as "not spicy". It never changes the price.
_Avoid_: Option, modifier, add-on

**Customer**:
The person who places an **Order**, known only by the name and phone number given on that **Order**.
_Avoid_: User, member, account

**Pickup**:
The moment the **Customer** collects an **Order** at the restaurant and pays for it.
_Avoid_: Delivery, shipping

**Order Number**:
The short running number a **Customer** quotes to staff at **Pickup**, such as #42.
_Avoid_: Order ID, queue number

**Order Status**:
Where an **Order** stands: Pending (awaiting the restaurant), Preparing, Ready (awaiting **Pickup**), Completed (collected and paid), or Cancelled.
_Avoid_: State, stage

**No-show**:
A Ready **Order** whose **Customer** never came to **Pickup**. The restaurant marks it Cancelled; this is the only way a Ready **Order** becomes Cancelled.
_Avoid_: Abandoned order, expired order
