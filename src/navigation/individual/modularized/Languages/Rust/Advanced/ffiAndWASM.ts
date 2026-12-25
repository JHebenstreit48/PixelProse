import type { Subpage } from '@/types/navigation';

const FFIAndWASM: Subpage = {
  name: 'FFI & WASM',
  subpages: [
    {
      name: 'C FFI & bindgen',
      path: '/rust/advanced/ffi-and-wasm/c-ffi-and-bindgen',
    },
    {
      name: 'WASM & Memory',
      path: '/rust/advanced/ffi-and-wasm/wasm-and-memory',
    },
  ],
};

export default FFIAndWASM;
