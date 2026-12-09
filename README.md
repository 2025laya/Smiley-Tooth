## To Create Your Own Branch
```powershell
git checkout -b `yourName`
```
# when you decide to push your edits write these commands :
```powershell
git add .
git commit -m "any commit you want"
git push -u origin yourBranchName
```
________________________________________________________
# To Switch To Another Branch
```powershell
git checkout 'BranchName'
```
________________________________________________________
#When You Decide to commit The another Branch's edits
```powershell
git checkout 'BranchName'
git pull origin 'TheAnotherBranch'sEdits'
```
________________________________________________________

### FrontEnd 
first , write in command line of frontend folder these lines :
```powershell
npm install
npm install boostrap
npm install bootstrap@6.0.0-alpha.1
npm install @fortawesome/fontawesome-free
```
_________________________________________________________
but these commands are written just for once !!!


### BackEnd
first , write in command line of backend folder these lines :
```powershell
Remove-Item -Recurse -Force node_modules
npm install
npm run dev
```
__________________________________________________________
but these commands are written just for once !!!
