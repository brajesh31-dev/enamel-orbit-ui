# Die Set

Move a two-axis punch over a guide grid; its die and separate target shadow reveal the selected offset.

[Live component](https://brajesh31-dev.github.io/enamel-orbit-ui/die-set/)

```html
<enamel-orbit-die-set></enamel-orbit-die-set>
```

`npm install @brajesh31-dev/enamel-orbit-ui-die-set` requires registry publication.

**API:** value {yaw,pitch}, integer −24 to +24 mm per axis. Emits {yaw,pitch}. Effective user actions emit composed, bubbling `enamel-orbit-change`. Property setters are silent.
