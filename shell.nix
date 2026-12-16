{
  pkgs ? import <nixpkgs> { },
}:

pkgs.mkShell {
  packages = with pkgs; [
    prettierd
    typescript
    astro-language-server
    tailwindcss-language-server
  ];
}
