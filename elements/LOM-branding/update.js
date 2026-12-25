function (instance, properties, context) {
  var block = document.getElementById(instance.data.blockId);
  if (!block) {
    return;
  }

  if (properties.is_visible === false) {
    block.classList.add('hide');
  } else {
    block.classList.remove('hide');
  }

  block.style.display = properties.show_methods === false ? 'none' : 'flex';
}
