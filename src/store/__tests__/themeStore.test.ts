import { act } from "react";
import { useThemeStore } from "../themeStore";


describe("useThemeStore", () => { 
   beforeEach(()=>{   
    const {setTheme} = useThemeStore.getState();
    setTheme("light");
   })  

   it("should have default theme as light", () => {
      const { theme } = useThemeStore.getState();
      expect(theme).toBe("light");
   });

   it("should toggle theme from light to dark", () => {
        const { toggleTheme, theme } = useThemeStore.getState();
        expect(theme).toBe("light");
        act(() => {
             toggleTheme();
        });
        const { theme: newTheme } = useThemeStore.getState();
        expect(newTheme).toBe("dark");
   })

   it("should change light theme to dark" ,()=>{
      const { setTheme } = useThemeStore.getState();

      act(() => {
          setTheme("dark");
      });
      const { theme: newTheme } = useThemeStore.getState();
      expect(newTheme).toBe("dark");
   })

   it("should change dark theme to light", () => {
      const { setTheme } = useThemeStore.getState();

      act(() => {
          setTheme("light");
      });
      const { theme: newTheme } = useThemeStore.getState();
      expect(newTheme).toBe("light");
   })

});