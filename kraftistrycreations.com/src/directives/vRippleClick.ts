import type { DirectiveBinding } from 'vue';

export default {
  mounted(el: HTMLElement, binding: DirectiveBinding) {
    el.rippleClick = (event: Event) => {
      if (!(el === event.target || el.contains(event.target as Node))) {
        binding.value(event); // Call the method passed to the directive
        
        // Calculate click coordinates relative to the button boundaries
        const rect = el.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        // Create the circle span element
        const circle = document.createElement('span');
        circle.classList.add('circle');

        // Use the largest side of the button as the circle size to ensure full coverage
        const size = Math.max(rect.width, rect.height);
        circle.style.width = `${size}px`;
        circle.style.height = `${size}px`;

        // Center the circle precisely on the cursor coordinate point
        circle.style.left = `${x - size / 2}px`;
        circle.style.top = `${y - size / 2}px`;

        // Append circle element to the button element container
        el.appendChild(circle);

        // Remove the element after the animation finishes to keep DOM clean
        circle.addEventListener('animationend', () => {
          circle.remove();
        });
      }
    }
    // el.rippleClick = (event: Event) => {
    //   // Check if the click is outside the element and its children
    //   if (!(el === event.target || el.contains(event.target as Node))) {
    //     binding.value(event); // Call the method passed to the directive
    //   }
    // };
    // document.body.addEventListener('click', el.rippleClick);
  },
  unmounted(el: HTMLElement) {
    document.body.removeEventListener('click', el.rippleClick);
    // document.body.removeEventListener('click', el.rippleClick);
  }
};

// Extend HTMLElement type for TypeScript
declare global {
  interface HTMLElement {
    rippleClick?: (event: Event) => void;
  }
};
