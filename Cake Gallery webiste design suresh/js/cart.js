// Shared non-sensitive demo cart utilities. Cart contents persist in this browser only.
window.CakeGalleryCart={key:'cg-inr-cart',items(){return window.CakeGalleryStorage.get(this.key,[])},save(items){window.CakeGalleryStorage.set(this.key,items)},quantity(){return this.items().reduce((sum,item)=>sum+Number(item.qty||0),0)},clear(){window.CakeGalleryStorage.remove(this.key)}};
